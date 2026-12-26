import React, { useDeferredValue, useEffect, useRef, useState, type ReactNode } from 'react';
import {
  Modal,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Close, s } from '../../concert/design';
import type { Profile } from '../../concert/engine';
import { useGloss } from '../../concert/Gloss';
import { useKeys } from '../../concert/keys';
import { local, type Lesson, type Task } from '../../concert/schema';
import { useSounds } from '../../concert/useSounds';
import { useVoice } from '../../concert/voice';
import { Key, MainKey, type Glyph } from '../../ui/Key';
import { motion, web } from '../../ui/motion';
import { c } from '../../ui/paint';
import { Text } from '../../ui/Text';
import { useFlat, useWide } from '../../ui/Theme';
import { useWayBack } from '../../ui/useWayBack';
import { comesBack, neighbours, strengths, type AlbumUnit, type AlbumWord } from './collection';
import type { Topic } from '../course';
import type { Forms } from '../dictionary';
import { isIdle, useCover } from '../onstage';
import { InThemes, noRing, READER, Strength, WordHead, type Say } from './WordParts';
import { StudyKey } from './Study';
import { usePage } from './usePage';
import { WordPicture } from './WordPicture';
import { WordTexts } from './WordTexts';

/** The words of this page have no lesson of their own. */
const nowhere = { id: 'dictionary', tasks: [] as Task[] } as unknown as Lesson;
const nothing = {} as Task;
const ignore = () => undefined;

type Spot = { pageX: number; pageY: number };

/**
 * A page of the dictionary: what a word looks like, sounds like, means, and how one uses it. On a
 * phone the text comes up over the picture. On a laptop the album lies open on two pages.
 */
export function WordPage({
  name,
  units,
  forms,
  topics,
  profile,
  clips,
  now,
  reduced,
  theme,
  lessonFor,
  onWord,
  onTheme,
  onClose,
  onOpen,
  onStudy,
}: {
  name: string;
  /** The words of the theme from which the page was opened. The arrows lead through them. */
  theme?: string[];
  /** A lesson of ten with this word in it. */
  lessonFor: (name: string) => Lesson;
  units: AlbumUnit[];
  forms: Record<string, Forms>;
  topics: Topic[];
  profile: Profile;
  clips: Record<string, string>;
  now: number;
  reduced?: boolean;
  onWord: (name: string) => void;
  /** To the other words of a theme. */
  onTheme: (id: string) => void;
  /** `moved` when the browser has already shown the way back. */
  onClose: (moved?: boolean) => void;
  onOpen: (l: Lesson) => void;
  onStudy: (words: AlbumWord[], on: boolean) => void;
}) {
  const { lang } = profile;
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  const flat = useFlat();
  /** An open book. On a phone on its side it fills the screen. */
  const wide = useWide() || flat;
  const { width, height } = useWindowDimensions();
  useCover();
  useWayBack(onClose);
  const word = units.flatMap((u) => u.words).find((w) => w.pl === name)!;
  const { n, of, before, next } = neighbours(units, name, theme);
  const { page, lost } = usePage(topics, name, [before, next]);
  /** The word whose picture and name are out of sight, because the learner reads further down. */
  const [passed, setPassed] = useState<string>();
  const below = passed === name;
  const voice = useVoice(ignore, clips);
  const speaking = voice.speaking ? voice.activeLine?.[1] : undefined;
  const say: Say = (text, slow) =>
    voice.speak([[READER, text === name ? (word.expansion ?? text) : text]], slow);
  const { frame, gloss, tooltip, open, hide, touch } = useGloss(nowhere, nothing, lang, say);
  // A screen reader begins with the page, and Enter does not press the first key on it.
  useEffect(() => frame.current?.focus(), [frame]);

  // The picture says its name when its page opens, unless the learner has switched the sounds off.
  const { enabled } = useSounds();
  const opening = useRef(() => {});
  useEffect(() => {
    opening.current = () => (enabled && !profile.paused?.listen ? say(name) : voice.stop());
  });
  useEffect(() => opening.current(), [name]);

  function turn(to?: string) {
    if (!to) return;
    hide();
    onWord(to);
  }
  /** A swipe turns the page too. The left edge of the screen belongs to the browser. */
  const swipe = useRef<Spot>(undefined);
  function turnTo({ pageX, pageY }: Spot) {
    if (!swipe.current || swipe.current.pageX < 24) return;
    const [x, y] = [pageX - swipe.current.pageX, pageY - swipe.current.pageY];
    if (Math.abs(x) < 60 || Math.abs(x) < 2.5 * Math.abs(y)) return;
    turn(x < 0 ? next : before);
  }
  const start = () => onOpen(lessonFor(name));
  useKeys((key) => {
    if (key === 'Escape') {
      if (open) hide();
      else onClose();
    } else if (key === 'ArrowLeft') turn(before);
    else if (key === 'ArrowRight') turn(next);
    else if (key === 'Enter' && isIdle(frame)) start();
    else return;
    return true;
  });

  const arrow = (label: string, icon: Glyph, to?: string) => (
    <Key
      tone={to ? 'plain' : 'off'}
      disabled={!to}
      accessibilityLabel={label + (to ? ': ' + to : '')}
      onPress={() => turn(to)}
      style={ui.arrow}
    >
      <Ionicons accessible={false} name={icon} size={24} color={to ? c.ink : c.muted} />
    </Key>
  );
  const dock = (
    <View style={ui.dock}>
      {arrow(tr('Предыдущее слово', 'Previous word'), 'arrow-back', before)}
      <MainKey onPress={start} style={ui.main}>
        {profile.sessions['word.' + name]
          ? tr('Продолжить', 'Continue')
          : tr('Урок с этим словом', 'A lesson with this word')}
      </MainKey>
      {arrow(tr('Следующее слово', 'Next word'), 'arrow-forward', next)}
    </View>
  );

  const picture = (
    <View id="word-picture" style={[wide ? ui.corner : ui.still, motion.picture]}>
      <WordPicture name={name} live={!below} style={ui.whole} />
    </View>
  );
  // The picture says its word too. For the keyboard and a screen reader there is the key.
  const touched = (style: object) => (
    <Pressable aria-hidden tabIndex={-1} onPress={() => say(name)} style={style} />
  );
  const about = (
    <>
      <WordHead {...{ word, forms, lang, speaking, say }} />
      <View style={ui.known}>
        <Strength word={word} lang={lang} />
        <View style={{ flex: 1 }}>
          {word.level ? (
            <Text style={[s.text, ui.strength]}>{local(strengths[word.level], lang)}</Text>
          ) : null}
          <Text style={s.small}>{local(comesBack(word, profile, now), lang)}</Text>
        </View>
        <StudyKey
          name={name}
          on={word.stage !== 'asleep'}
          lang={lang}
          onChange={(on) => onStudy([word], on)}
        />
      </View>
      <InThemes name={name} lang={lang} onTheme={onTheme} />
    </>
  );
  const texts = page ? (
    <Later>
      <WordTexts {...{ word, page, forms: forms[name], lang, reduced, voice, say, gloss }} />
    </Later>
  ) : lost ? (
    <Text style={s.text}>
      {tr(
        'Примеры не загрузились. Проверь интернет и открой слово ещё раз.',
        'The examples didn’t load. Check your connection and open the word again.'
      )}
    </Text>
  ) : null;

  const head = (
    <View style={[s.head, ui.head, below && ui.bar]} pointerEvents="box-none">
      <Close
        label={tr('В словарь', 'Back to the dictionary')}
        onPress={() => onClose()}
        floats={!below}
      />
      {below ? (
        <>
          <Text numberOfLines={1} style={[s.name, ui.where]}>
            {name}
          </Text>
          <Key
            tone="sound"
            lip={3}
            round={14}
            accessibilityLabel={tr('Послушать', 'Listen')}
            onPress={() => say(name)}
            style={ui.sound}
          >
            <Ionicons accessible={false} name="volume-medium" size={24} color={c.soundInk} />
          </Key>
        </>
      ) : (
        <Text style={[s.small, ui.place]}>{tr(n + ' из ' + of, n + ' of ' + of)}</Text>
      )}
    </View>
  );

  // The book is as high as the window. Below the picture there has to be room for the word.
  const book = flat
    ? { flex: 1, alignSelf: 'stretch' as const, borderRadius: 0 }
    : { width: Math.min(1180, width - 40), height: Math.min(900, height - 40) };
  const left = flat
    ? Math.min(height * 0.95, width * 0.45)
    : Math.min(book.width! / 2, book.height! * 0.66);
  return (
    <Modal transparent visible onRequestClose={Platform.OS === 'web' ? undefined : () => onClose()}>
      <SafeAreaView id="word-page" style={[s.root, !wide && ui.open, motion.page]}>
        <View
          ref={frame}
          tabIndex={-1}
          style={[s.body, noRing, wide && ui.table]}
          onStartShouldSetResponderCapture={touch}
          onTouchStart={({ nativeEvent: { touches } }) =>
            (swipe.current = touches.length === 1 ? touches[0] : undefined)
          }
          onTouchEnd={({ nativeEvent: { changedTouches } }) => turnTo(changedTouches[0])}
        >
          {wide ? (
            <View style={[ui.book, book]}>
              <View style={{ width: left }}>
                {head}
                <View key={name} id="leaf-left" style={ui.leftLeaf}>
                  <View>
                    {picture}
                    {touched(StyleSheet.absoluteFill)}
                  </View>
                  {flat ? null : (
                    <ScrollView style={s.body} contentContainerStyle={[ui.leftText, ui.texts]}>
                      {about}
                    </ScrollView>
                  )}
                </View>
                {dock}
              </View>
              <View style={ui.spine} />
              <ScrollView
                key={name}
                id="leaf-right"
                style={ui.rightLeaf}
                contentContainerStyle={[ui.rightText, ui.texts]}
                onScroll={open ? hide : undefined}
                scrollEventThrottle={60}
              >
                {flat ? about : null}
                {texts}
              </ScrollView>
            </View>
          ) : (
            <>
              {head}
              <View key={name} id="leaf" style={s.body}>
                {picture}
                <ScrollView
                  style={s.body}
                  onScroll={({ nativeEvent }) => {
                    setPassed(nativeEvent.contentOffset.y > width * 0.75 ? name : undefined);
                    if (open) hide();
                  }}
                  scrollEventThrottle={60}
                >
                  {touched(ui.window)}
                  <View style={[ui.sheet, ui.texts]}>
                    {about}
                    {texts}
                  </View>
                </ScrollView>
              </View>
              <View style={ui.edge}>{dock}</View>
            </>
          )}
          {tooltip}
        </View>
      </SafeAreaView>
    </Modal>
  );
}

/** The page opens with the word. Everything that is read comes a moment later. */
const Later = ({ children }: { children: ReactNode }) =>
  useDeferredValue(true, false) ? children : null;

// On a small phone a fixed overlap would hide the feet of a character in a 4:3 picture.
const overlap = 'min(28px, 5vw)';
const ui = StyleSheet.create({
  // The album is hidden under it. While the sheet comes up, one sees it around the picture.
  open: web({ backgroundColor: 'transparent' }),
  // The picture stays where it is, and the text comes up over it. It is not in the part that moves,
  // because there WebKit does not paint it while it flies.
  still: { position: 'absolute', top: 0, left: 0, right: 0 },
  window: { aspectRatio: 4 / 3 },
  // The corner of the book. While the picture flies, the book does not cut it.
  corner: { borderTopLeftRadius: 28, overflow: 'hidden' },
  whole: { borderRadius: 0, pointerEvents: 'none' },
  sheet: {
    marginTop: -28,
    paddingTop: 20,
    paddingBottom: 28,
    paddingHorizontal: 16,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    ...web({
      marginTop: `calc(-1 * ${overlap})`,
      borderTopLeftRadius: overlap,
      borderTopRightRadius: overlap,
    }),
    backgroundColor: c.page,
    boxShadow: '0 -8px 24px rgba(16,32,24,0.14)',
  },
  texts: { gap: 28 },
  known: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: -8 },
  strength: { fontWeight: '700' },
  // Its name keeps it above the picture that flies in, see onstage.web.ts.
  head: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    zIndex: 2,
    justifyContent: 'space-between',
    ...web({ viewTransitionName: 'page-head' }),
  },
  bar: {
    paddingTop: 6,
    paddingBottom: 6,
    borderBottomWidth: 2,
    borderColor: c.outline,
    backgroundColor: c.page,
  },
  where: { flex: 1 },
  place: {
    marginRight: 4,
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 18,
    overflow: 'hidden',
    color: c.ink,
    backgroundColor: c.card,
  },
  sound: { width: 50, height: 41, marginRight: 8, alignItems: 'center', justifyContent: 'center' },
  edge: { borderTopWidth: 2, borderColor: c.outline, backgroundColor: c.page },
  dock: { flexDirection: 'row', gap: 8, paddingHorizontal: 16, paddingVertical: 12 },
  main: { flex: 1, paddingHorizontal: 6 },
  arrow: { width: 48, alignItems: 'center', justifyContent: 'center' },
  table: { alignItems: 'center', justifyContent: 'center' },
  book: {
    flexDirection: 'row',
    borderRadius: 28,
    overflow: 'hidden',
    backgroundColor: c.card,
    boxShadow: '0 0 0 2px var(--outline), 0 24px 60px rgba(16,32,24,0.14)',
  },
  spine: { width: 2, backgroundColor: c.outline },
  // A leaf that turns keeps the shape and the paper of its side of the book.
  leftLeaf: { flex: 1, borderTopLeftRadius: 28, overflow: 'hidden', backgroundColor: c.card },
  rightLeaf: {
    flex: 1,
    borderTopRightRadius: 28,
    borderBottomRightRadius: 28,
    backgroundColor: c.page,
  },
  leftText: { paddingHorizontal: 24, paddingTop: 20, paddingBottom: 16 },
  rightText: { paddingHorizontal: 32, paddingVertical: 28 },
});
