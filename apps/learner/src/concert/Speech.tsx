import React, { Fragment, type ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Bubble, Loud, Said } from '../ui/Bubble';
import { motion } from '../ui/motion';
import { c } from '../ui/paint';
import { hasPicture, Picture } from '../ui/Picture';
import { Span, Text } from '../ui/Text';
import { useFlat, useRoom } from '../ui/Theme';
import { beside, gap, laidOut, solved } from './aloud';
import { Blank } from './Blank';
import { Following } from './Following';
import type { useGloss } from './Gloss';
import { local, type Actor, type Lang, type Line, type Task } from './schema';
import { nameOf } from './speaker';
import type { useVoice } from './voice';
import { slowLabel } from './voice-profiles';

type Shared = {
  lang: Lang;
  voice: ReturnType<typeof useVoice>;
  speak: (lines: Line[]) => void;
  gloss: ReturnType<typeof useGloss>['gloss'];
};

/** One line of a talk. A tap plays it, and the words light up as they are said. */
export function SpokenLine({
  line,
  onSlow,
  soon,
  lang,
  voice,
  speak,
  gloss,
}: Shared & {
  line: Line;
  /** Reads it slowly. */
  onSlow?: () => void;
  soon?: boolean;
}) {
  const [actor, text] = line;
  return (
    <Heard label={nameOf(actor) + ' · ' + text} onPress={() => speak([line])}>
      <Said length={text.length}>
        <Loud on={voice.speaking} />{' '}
        {onSlow ? (
          <Span
            accessibilityRole="button"
            accessibilityLabel={lang === 'ru' ? 'Медленно' : 'Slow'}
            onPress={(e) => {
              e.stopPropagation();
              onSlow();
            }}
            style={ui.slow}
          >
            {'\u00a0' + slowLabel(lang) + '\u00a0 '}
          </Span>
        ) : null}
        <Following talking={voice.speaking || !!soon} reached={voice.reached}>
          {(upTo) => gloss(text, upTo)}
        </Following>
      </Said>
    </Heard>
  );
}

/** A bubble that is a key. */
function Heard({
  label,
  onPress,
  children,
}: {
  label: string;
  onPress: () => void;
  children: ReactNode;
}) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress}>
      <Bubble style={motion.appear}>{children}</Bubble>
    </Pressable>
  );
}

/** A letter or a notice on its sheet of paper. The learner reads it, and a tap reads it aloud. */
export function Letter({
  task: t,
  actor,
  lang,
  voice,
  speak,
  gloss,
}: Shared & { task: Task; actor: Actor }) {
  const text = beside(t) ?? '';
  const reads = voice.speaking && voice.activeLine?.[1] === text;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={(lang === 'ru' ? 'Послушать: ' : 'Listen: ') + text}
      disabled={!voice.canSpeak}
      onPress={() => (voice.speaking ? voice.stop() : speak([[actor, text]]))}
      style={[ui.paper, motion.appear]}
    >
      <Text style={ui.letter}>
        {reads ? (
          <Following talking reached={voice.reached}>
            {(upTo) => gloss(laidOut(text), upTo)}
          </Following>
        ) : (
          gloss(laidOut(text))
        )}
      </Text>
      {voice.canSpeak ? (
        <View style={ui.corner}>
          <Loud on={reads} />
        </View>
      ) : null}
    </Pressable>
  );
}

/** The sentence of the exercise. A gap in it takes the right word once the answer is in. */
export function Sentence({
  task: t,
  actor,
  word,
  small,
  soon,
  reduced,
  lang,
  voice,
  speak,
  gloss,
}: Shared & {
  task: Task;
  actor: Actor;
  /** What belongs into the gap, once the answer is in. */
  word?: string;
  /** The answers need the room. */
  small?: boolean;
  /** It is read aloud in a moment. */
  soon?: boolean;
  reduced?: boolean;
}) {
  const text = t.context ?? t.prompt;
  const written = local(text, lang);
  const flat = useFlat();
  const keyboard = useRoom() === 'tight' && !flat;
  const picture =
    t.shows && hasPicture(t.shows) && !(small && keyboard) ? (
      <Picture
        name={t.shows}
        live={reduced === false}
        style={[ui.picture, small && ui.smallPicture]}
      />
    ) : null;
  const length = small ? 200 : written.length;
  if (typeof text !== 'string')
    return (
      <Bubble style={motion.appear}>
        {picture}
        <Said length={length}>{written}</Said>
      </Bubble>
    );
  const parts = text.split(gap);
  const heard = beside(t) ?? (word === undefined ? undefined : solved(t, word));
  const words = parts.map((part, i) => (
    <Fragment key={i}>
      {!i ? null : word === undefined || parts.length > 2 ? (
        <Blank />
      ) : (
        <Span style={ui.filled}>{word}</Span>
      )}
      {part === heard ? (
        <Following
          talking={soon || (voice.speaking && voice.activeLine?.[1] === heard)}
          reached={voice.reached}
        >
          {(upTo) => gloss(part, upTo)}
        </Following>
      ) : (
        gloss(part)
      )}
    </Fragment>
  ));
  if (!heard || !voice.canSpeak)
    return (
      <Bubble style={motion.appear}>
        {picture}
        <Said length={length}>{words}</Said>
      </Bubble>
    );
  return (
    <Heard
      label={(lang === 'ru' ? 'Послушать: ' : 'Listen: ') + heard}
      onPress={() => (voice.speaking ? voice.stop() : speak([[actor, heard]]))}
    >
      {picture}
      <Said length={length}>
        <Loud on={voice.speaking} /> {words}
      </Said>
    </Heard>
  );
}

const ui = StyleSheet.create({
  paper: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: 560,
    paddingTop: 14,
    paddingBottom: 16,
    paddingHorizontal: 18,
    borderRadius: 6,
    backgroundColor: c.card,
    boxShadow: '0 3px 0 rgba(16,32,24,0.12), 0 10px 26px rgba(16,32,24,0.16)',
  },
  letter: { fontSize: 15.5, lineHeight: 23, fontWeight: '500' },
  corner: { position: 'absolute', right: 10, bottom: 8 },
  picture: { width: 212, maxWidth: '100%' },
  smallPicture: { width: 116 },
  filled: { color: c.rightInk, fontWeight: '800' },
  slow: { color: c.soundText, fontWeight: '800' },
});
