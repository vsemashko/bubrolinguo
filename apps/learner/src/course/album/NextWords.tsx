import React, { useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { s } from '../../concert/design';
import { tied } from '../../concert/finish/finish-facts';
import { actors, local, type Actor, type Lang } from '../../concert/schema';
import type { Doing } from '../../mascots/show';
import { MainKey } from '../../ui/Key';
import { after, motion, web } from '../../ui/motion';
import { c } from '../../ui/paint';
import { Text } from '../../ui/Text';
import { useTheme, useWide } from '../../ui/Theme';
import { Alive } from '../road/Alive';
import { nextUp, type AlbumWord, type Stage } from './collection';
import { useAway } from '../road/scrolling';
import { WordPicture } from './WordPicture';
import { Due } from './WordTile';

/** Where the cards of a hand are: the first one in front, the others behind it on both sides. */
const places = [
  { x: 0, y: 0, turn: 0, scale: 1 },
  { x: -0.62, y: 0.05, turn: -8, scale: 0.84 },
  { x: 0.62, y: 0.05, turn: 8, scale: 0.84 },
  { x: -0.94, y: 0.12, turn: -15, scale: 0.68 },
  { x: 0.94, y: 0.12, turn: 15, scale: 0.68 },
];

/** What is going on behind the cards. */
const scenes: Record<Stage, { ground: string; light: string; dealer: Actor; doing?: Doing }> = {
  due: { ground: c.goldSoft, light: 'var(--goldLip)', dealer: 'szarlotka' },
  fresh: { ground: c.freshSoft, light: 'var(--fresh)', dealer: 'szarlotka' },
  known: { ground: c.right, light: 'var(--main)', dealer: 'szarlotka' },
  asleep: { ground: c.night, light: 'var(--talk)', dealer: 'rudek', doing: 'doze' },
};

/**
 * The next words as a hand of cards, with the dog who deals them behind it, and the one key of the
 * page. The words are in the album too, so a screen reader hears only the key.
 */
export function NextWords({
  words,
  begun,
  lang,
  reduced,
  quiet,
  grown,
  onOpen,
  onStart,
}: {
  /** The words of the next lesson, the most urgent first. */
  words: AlbumWord[];
  /** The lesson has been left in the middle. */
  begun: boolean;
  lang: Lang;
  reduced?: boolean;
  /** Something else on the page is playing. */
  quiet: boolean;
  /** The card that turns into the page of its word, and back. */
  grown?: string;
  onOpen: (name: string) => void;
  onStart: () => void;
}) {
  const wide = useWide();
  const dark = useTheme().theme === 'dark';
  const box = useRef<View>(null);
  const away = useAway(box);
  const [up, setUp] = useState<string>();
  const { title, note, action } = nextUp(words);
  const { ground, light, dealer, doing } = scenes[words[0].stage];
  const asleep = words[0].stage === 'asleep';
  const size = wide ? 164 : 138;
  const key = (
    <MainKey onPress={onStart} style={wide && ui.key}>
      {begun ? (lang === 'ru' ? 'Продолжить' : 'Continue') : local(action, lang)}
    </MainKey>
  );
  const heading = (
    <>
      <Text style={[s.title, ui.title, !wide && ui.above]}>{tied(local(title, lang))}</Text>
      {note ? <Text style={[s.text, !wide && ui.centered]}>{tied(local(note, lang))}</Text> : null}
    </>
  );
  const hand = (
    <View aria-hidden style={[ui.hand, wide && ui.wideHand, { height: size * 1.4 }]}>
      {/* A lamp above the stage is on them. */}
      <View
        style={[
          ui.light,
          dark && ui.nightLight,
          { width: size * 3, height: size * 3, left: size * -1.5 },
          web({
            backgroundImage: `radial-gradient(closest-side, ${dark ? light : 'var(--card)'}, transparent)`,
          }),
        ]}
      />
      {/* Nobody is seen until the cards are there to hide behind. */}
      <View style={[ui.behind, { top: size * -0.5 }]}>
        <View
          style={[
            ui.dealer,
            { left: size * -0.75, width: size * 1.5, top: size * (asleep ? 0.13 : 0.41) },
            motion.popsUp,
          ]}
        >
          <Alive
            presenter={{ id: actors[dealer], reduced }}
            size={size * 1.5}
            doing={doing}
            start={1}
          />
        </View>
      </View>
      {places
        .slice(0, words.length)
        .map((place, i) => (
          <Card
            key={words[i].pl}
            word={words[i]}
            place={place}
            n={i}
            size={size}
            live={!asleep && !away && (up ? up === words[i].pl : !quiet && !i)}
            lifted={up === words[i].pl}
            grows={grown === words[i].pl}
            onOpen={onOpen}
            onUp={setUp}
          />
        ))
        .reverse()}
    </View>
  );
  return (
    <View ref={box} style={[ui.stage, wide && ui.wideStage, { backgroundColor: ground }]}>
      {wide ? (
        <View style={ui.words}>
          {heading}
          {key}
        </View>
      ) : null}
      {hand}
      {wide ? null : (
        <>
          {asleep ? <View>{heading}</View> : null}
          {key}
        </>
      )}
    </View>
  );
}

function Card({
  word: { pl, stage },
  place: { x, y, turn, scale },
  n,
  size,
  live,
  lifted,
  grows,
  onOpen,
  onUp,
}: {
  word: AlbumWord;
  place: (typeof places)[number];
  n: number;
  /** How wide the first card is. */
  size: number;
  live: boolean;
  lifted: boolean;
  grows: boolean;
  onOpen: (name: string) => void;
  onUp: (name?: string) => void;
}) {
  return (
    <View
      style={[
        ui.place,
        motion.key,
        {
          width: size,
          marginLeft: -size / 2,
          transform: [
            { translateX: x * size },
            { translateY: (y - (lifted ? 0.06 : 0)) * size },
            { rotate: turn + 'deg' },
            { scale },
          ],
        },
      ]}
    >
      <Pressable
        tabIndex={-1}
        onPress={() => onOpen(pl)}
        onHoverIn={() => onUp(pl)}
        onHoverOut={() => onUp()}
        style={[ui.card, motion.dealt, after(n, 60)]}
      >
        <View style={[ui.picture, grows && motion.picture]}>
          <WordPicture name={pl} live={live} asleep={stage === 'asleep'} style={ui.whole} />
        </View>
        {/* What is covered by the next card is empty. */}
        <Text
          numberOfLines={1}
          style={[ui.name, size > 150 && ui.large, !!x && { textAlign: x < 0 ? 'left' : 'right' }]}
        >
          {pl}
        </Text>
        {stage === 'due' ? <Due left={x < 0} /> : null}
      </Pressable>
    </View>
  );
}

const ui = StyleSheet.create({
  stage: {
    borderRadius: 28,
    paddingTop: 6,
    paddingHorizontal: 16,
    paddingBottom: 14,
    gap: 16,
    overflow: 'hidden',
  },
  wideStage: { flexDirection: 'row', paddingLeft: 32, paddingRight: 0, paddingBottom: 26 },
  words: { width: 276, gap: 8, justifyContent: 'center', paddingTop: 20 },
  title: { fontSize: 28, lineHeight: 35 },
  above: { fontSize: 22, lineHeight: 29, textAlign: 'center' },
  centered: { textAlign: 'center' },
  key: { marginTop: 14 },
  hand: { alignSelf: 'stretch' },
  wideHand: { flex: 1 },
  light: { position: 'absolute', top: '-70%', marginLeft: '50%', opacity: 0.8 },
  nightLight: { opacity: 0.34 },
  behind: { position: 'absolute', left: 0, right: 0, bottom: 0, overflow: 'hidden' },
  dealer: { position: 'absolute', marginLeft: '50%' },
  place: { position: 'absolute', left: '50%', bottom: 0 },
  card: {
    padding: 5,
    paddingBottom: 3,
    borderRadius: 14,
    backgroundColor: c.bright,
    boxShadow: '0 2px 0 rgba(16,32,24,0.14), 0 8px 18px rgba(16,32,24,0.2)',
  },
  picture: { borderRadius: 10, overflow: 'hidden', pointerEvents: 'none' },
  // Behind the edge of a turned picture there is the white of the card, and nothing dark.
  whole: { borderRadius: 0, backgroundColor: c.bright },
  name: {
    fontSize: 14,
    lineHeight: 21,
    fontWeight: '800',
    paddingHorizontal: 5,
    textAlign: 'center',
    color: c.goldInk,
  },
  large: { fontSize: 17, lineHeight: 27 },
});
