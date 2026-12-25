import React, { Fragment, type ReactNode } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { cast } from '../mascots/cast';
import { Bubble, Loud, Said } from '../ui/Bubble';
import { motion } from '../ui/motion';
import { c } from '../ui/paint';
import { hasPicture, Picture } from '../ui/Picture';
import { Span } from '../ui/Text';
import { beside, gap, solved } from './aloud';
import { Following } from './Following';
import type { useGloss } from './Gloss';
import { actors, local, type Actor, type Lang, type Line, type Task } from './schema';
import type { useVoice } from './voice';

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
    <Heard label={cast[actors[actor]].short + ' · ' + text} onPress={() => speak([line])}>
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
            {'\u00a0½\u00a0 '}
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
  const picture =
    t.shows && hasPicture(t.shows) ? (
      <Picture name={t.shows} live={reduced === false} style={ui.picture} />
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
        <Span style={ui.gap}>{'\u00a0'.repeat(14)}</Span>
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
  picture: { width: 212, maxWidth: '100%' },
  gap: {
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: c.sound,
    borderRadius: 9,
    backgroundColor: c.page,
  },
  filled: { color: c.rightInk, fontWeight: '800' },
  slow: { color: c.soundText, fontWeight: '800' },
});
