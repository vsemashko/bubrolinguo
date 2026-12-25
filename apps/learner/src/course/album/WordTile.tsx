import React, { memo, useRef, type RefObject } from 'react';
import { StyleSheet, View, type ScrollView } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { bi, local, type Label, type Lang } from '../../concert/schema';
import { motion } from '../../ui/motion';
import { c } from '../../ui/paint';
import { Text } from '../../ui/Text';
import { cardId, LEVELS, type Found, type Stage } from './collection';
import { useNear } from '../onstage';
import { Badge, Name, Note, PhotoKey } from '../hub/PhotoKey';
import { WordPicture } from './WordPicture';
import { Marked } from './WordParts';

const stages: Record<Stage, Label> = {
  asleep: bi('ещё спит', 'still asleep'),
  fresh: bi('новое слово', 'new word'),
  due: bi('пора вспомнить', 'due'),
  known: bi('в памяти', 'in memory'),
};
/** What a card says to those who cannot see it. */
const labelOf = ({ pl, ru, en, stage, level }: Found, lang: Lang) =>
  [
    pl + ' – ' + (lang === 'ru' ? ru : en),
    local(stages[stage], lang),
    ...(level ? [level + ' / ' + LEVELS] : []),
  ].join(', ');

/** The sign of a word that is due. */
export const Due = ({ left }: { left?: boolean }) => (
  <Badge tone="gold" left={left}>
    <Ionicons accessible={false} name="alarm" size={17} color={c.goldInk} />
  </Badge>
);

/** A picture of the album with its word. It moves while the learner looks at it. */
export const WordTile = memo(function WordTile({
  word,
  lang,
  live,
  first,
  large,
  grows,
  choosing,
  scroller,
  onOpen,
  onLook,
}: {
  word: Found;
  lang: Lang;
  live: boolean;
  /** On the screen when the album opens. */
  first: boolean;
  /** It takes two places: the sentence of the word stands beside the picture. */
  large: boolean;
  /** This picture turns into the one of the open page, and back. */
  grows: boolean;
  /**
   * On the right of the picture there is a key that adds the word. It says enough about whether the
   * word sleeps, and nobody wants to choose from grey pictures.
   */
  choosing?: boolean;
  scroller: RefObject<ScrollView | null>;
  onOpen: (name: string) => void;
  onLook: (name?: string) => void;
}) {
  const frame = useRef<View>(null);
  const near = useNear(frame, scroller, first);
  const { pl, stage, level, form } = word;
  const asleep = stage === 'asleep' && !choosing;
  const meaning = lang === 'ru' ? word.ru : word.en;
  return (
    <PhotoKey
      testID={cardId(pl)}
      accessibilityLabel={labelOf(word, lang)}
      flat={asleep}
      beside={large}
      onPress={() => onOpen(pl)}
      onPressIn={() => onLook(pl)}
      onHoverIn={() => onLook(pl)}
      onHoverOut={() => onLook()}
      onFocus={() => onLook(pl)}
      frame={frame}
      frameStyle={grows && motion.picture}
      picture={
        near || grows ? <WordPicture {...{ live, asleep }} name={pl} style={ui.picture} /> : null
      }
      corner={stage === 'due' ? <Due left={choosing} /> : null}
      part={level / LEVELS}
    >
      <View style={ui.line}>
        <Name large={large} color={asleep ? c.muted : stage === 'fresh' ? c.fresh : c.ink}>
          {pl}
        </Name>
        {asleep ? <Ionicons accessible={false} name="moon" size={14} color={c.muted} /> : null}
      </View>
      <Note lines={2}>{form ? form + ' · ' + meaning : meaning}</Note>
      {large ? (
        <Text style={[ui.sentence, asleep && { color: c.muted }]}>
          {asleep ? word.example.replaceAll('*', '') : <Marked text={word.example} />}
        </Text>
      ) : null}
    </PhotoKey>
  );
});

const ui = StyleSheet.create({
  picture: { borderRadius: 0 },
  line: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  sentence: { marginTop: 7, fontSize: 15, lineHeight: 21, fontWeight: '500' },
});
