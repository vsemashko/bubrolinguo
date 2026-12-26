import React, { memo } from 'react';
import { StyleSheet, View, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { motion, web } from '../../ui/motion';
import { c } from '../../ui/paint';
import { hasPicture, Picture } from '../../ui/Picture';
import { isOwn, Signs } from '../../ui/signs/Signs';
import { Span, Text } from '../../ui/Text';
import { useTheme } from '../../ui/Theme';
import { useStory } from '../onstage';
import { scenes, signs, sizeOnStage } from '../themes/signs';

const stages = [
  { ground: c.goldSoft, ink: c.goldText },
  { ground: c.freshSoft, ink: c.fresh },
  { ground: c.soundSoft, ink: c.soundText },
  { ground: c.wrong, ink: c.wrongInk },
  { ground: c.right, ink: c.rightInk },
];

/** The stage may be narrower than usual, and then its width decides. */
const sizeOf = (word: string) => {
  const size = sizeOnStage(word);
  const fontSize = `min(${size}cqh, ${(size * 0.75).toFixed(1)}cqw)`;
  return web({ fontSize, lineHeight: `calc(1.21 * ${fontSize})` }) as TextStyle;
};

/** React puts a drawing in anew each time it renders one, and a story would jump to its beginning. */
const Drawing = memo(Picture);

/**
 * A word that nobody has drawn yet: its sign in the light of a lamp, or the word itself on the
 * stage, among its neighbours. It is as large as the stage allows, on a card as well as on a page.
 */
function Sign({ name, live }: { name: string; live: boolean }) {
  const { ground, ink } =
    stages[[...name].reduce((n, l) => n + l.charCodeAt(0), 0) % stages.length];
  const sign = Object.hasOwn(signs, name) ? signs[name] : undefined;
  const [before, word, after] = (Object.hasOwn(scenes, name) && scenes[name]) || ['', name, ''];
  return (
    <View aria-hidden style={[StyleSheet.absoluteFill, ui.middle, { backgroundColor: ground }]}>
      <View style={[ui.floor, { backgroundColor: ink }]} />
      <View style={ui.lamp} />
      <View style={[motion.key, live && ui.near]}>
        {sign && isOwn(sign) ? (
          <Signs accessible={false} name={sign} size={64} color={ink} style={ui.sign} />
        ) : sign ? (
          <Ionicons accessible={false} name={sign} size={64} color={ink} style={ui.sign} />
        ) : (
          <Text style={[ui.scene, { color: ink }, !before && !after && sizeOf(word)]}>
            {before}
            <Span style={[ui.word, sizeOf(word)]}>{word}</Span>
            {after}
          </Text>
        )}
      </View>
    </View>
  );
}

/** The picture of a word. Until somebody has drawn it, its sign stands on the stage. */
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
  const picture = drawn ? (
    <Drawing name={name} live={plays} style={look} />
  ) : (
    <View style={[ui.stage, ui.measured, look]}>
      <Sign name={name} live={live && !asleep} />
    </View>
  );
  return asleep ? <View style={[ui.stage, ui.night, style]}>{picture}</View> : picture;
}

const ui = StyleSheet.create({
  stage: { width: '100%', aspectRatio: 4 / 3 },
  middle: { alignItems: 'center', justifyContent: 'center' },
  // The sign is measured by the height of the stage.
  measured: { overflow: 'hidden', borderRadius: 20, ...web({ containerType: 'size' }) },
  lamp: {
    position: 'absolute',
    height: '76%',
    aspectRatio: 1,
    borderRadius: 999,
    backgroundColor: c.card,
    opacity: 0.6,
  },
  floor: { position: 'absolute', left: 0, right: 0, bottom: 0, height: '19%', opacity: 0.13 },
  sign: web({ fontSize: '42cqh', lineHeight: '46cqh' }) as TextStyle,
  near: { transform: [{ scale: 1.09 }, { rotate: '-3deg' }] },
  night: { overflow: 'hidden', backgroundColor: c.night },
  sleeps: {
    height: '100%',
    borderRadius: 0,
    opacity: 0.5,
    ...web({ filter: 'saturate(0.5)' }),
  },
  dim: { opacity: 0.32 },
  scene: {
    paddingHorizontal: 14,
    fontSize: 18,
    lineHeight: 26,
    fontWeight: '700',
    textAlign: 'center',
    ...web({
      paddingLeft: '8cqw',
      paddingRight: '8cqw',
      fontSize: '12.5cqh',
      lineHeight: '18cqh',
      textWrap: 'balance',
    }),
  },
  word: { fontWeight: '800' },
});
const sleeps = { light: ui.sleeps, dark: [ui.sleeps, ui.dim] };
