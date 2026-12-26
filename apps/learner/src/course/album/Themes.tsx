import React, { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View, type ScrollView as Scroller } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Close, s } from '../../concert/design';
import { useKeys } from '../../concert/keys';
import { bi, local, type Lang, type Lesson } from '../../concert/schema';
import { Key } from '../../ui/Key';
import { motion } from '../../ui/motion';
import { c } from '../../ui/paint';
import { Text } from '../../ui/Text';
import { useWide } from '../../ui/Theme';
import { useWayBack } from '../../ui/useWayBack';
import { Badge, Name, Note, PhotoKey } from '../hub/PhotoKey';
import { GAP, Row } from '../hub/Row';
import { useNear, usePlaying } from '../onstage';
import { hundreds, sections, themesIn, type Section, type Theme } from '../themes/index';
import {
  batchOf,
  counted,
  doubles,
  hundredAt,
  themeOf,
  type AlbumUnit,
  type AlbumWord,
} from './collection';
import { NextWords } from './NextWords';
import { StudyMark } from './Study';
import { WordPicture } from './WordPicture';
import { WordTile } from './WordTile';

const WIDTH = 168;
/** So many words of a theme are drawn before the others. */
const FIRST = 12;
/** So much of the cover before is seen. */
const PEEP = 24;

/** How far the learner is with a theme. */
function progressOf({ words, studied, known }: ReturnType<typeof themeOf>, lang: Lang) {
  const all = counted(words.length, 'слово', 'слова', 'слов');
  const whole = studied === words.length;
  if (lang === 'en')
    return (
      words.length + '\u00a0words' + (studied ? ', learning ' + (whole ? 'all' : studied) : '')
    );
  if (known === words.length) return all + ', все в памяти';
  return all + (studied ? ', учишь\u00a0' + (whole ? 'все' : studied) : '');
}

/** Themes in a row, all of them or those of one section. */
export function ThemeRow({
  units,
  lang,
  section,
  onSection,
  onOpen,
}: {
  units: AlbumUnit[];
  lang: Lang;
  section?: Section;
  onSection: (section?: Section) => void;
  onOpen: (theme: Theme) => void;
}) {
  const row = useRef<Scroller>(null);
  const shown = themesIn(section);
  /** Another section begins with its first theme. */
  function choose(next?: Section) {
    row.current?.scrollTo({ x: 0, animated: false });
    onSection(next);
  }
  return (
    <Row
      title={lang === 'ru' ? 'Темы' : 'Themes'}
      count={shown.length}
      width={WIDTH}
      lang={lang}
      row={row}
      above={<Sections value={section} lang={lang} onValue={choose} />}
    >
      {shown.map((theme) => (
        <ThemeCover key={theme.id} {...{ theme, units, lang, row }} onOpen={() => onOpen(theme)} />
      ))}
    </Row>
  );
}

/** The most used words, a hundred at a time. The row opens where the learner is. */
export function HundredRow({
  units,
  lang,
  onOpen,
}: {
  units: AlbumUnit[];
  lang: Lang;
  onOpen: (theme: Theme) => void;
}) {
  const row = useRef<Scroller>(null);
  const at = useRef(hundredAt(units));
  useEffect(() => {
    // The one before it looks in from the left, so that the way back is seen.
    const x = at.current * (WIDTH + GAP) - 16 - PEEP;
    if (at.current) row.current?.scrollTo({ x, animated: false });
  }, []);
  return (
    <Row
      title={lang === 'ru' ? '3000 самых нужных слов' : 'The 3000 most used words'}
      count={hundreds.length}
      width={WIDTH}
      lang={lang}
      row={row}
    >
      {hundreds.map((theme) => (
        <ThemeCover key={theme.id} {...{ theme, units, lang, row }} onOpen={() => onOpen(theme)} />
      ))}
    </Row>
  );
}

/** What part of life the themes are about. There are too many of them to look through in one row. */
function Sections({
  value,
  lang,
  onValue,
}: {
  value?: Section;
  lang: Lang;
  onValue: (section?: Section) => void;
}) {
  const all = { id: undefined, title: bi('Все', 'All') };
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      accessibilityRole="radiogroup"
      accessibilityLabel={lang === 'ru' ? 'Раздел' : 'Section'}
      style={ui.sections}
      contentContainerStyle={ui.chips}
    >
      {[all, ...sections].map(({ id, title }) => {
        const checked = id === value;
        return (
          <Pressable
            key={id ?? 'all'}
            testID={'section-' + (id ?? 'all')}
            accessibilityRole="radio"
            aria-checked={checked}
            onPress={() => onValue(id)}
            style={({ pressed }) => [
              ui.chip,
              motion.key,
              checked && ui.checked,
              pressed && { transform: [{ scale: 0.95 }] },
            ]}
          >
            <Text style={[ui.chipLabel, checked && ui.checkedLabel]}>{local(title, lang)}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

function ThemeCover({
  theme,
  units,
  lang,
  row,
  onOpen,
}: {
  theme: Theme;
  units: AlbumUnit[];
  lang: Lang;
  row: React.RefObject<Scroller | null>;
  onOpen: () => void;
}) {
  const frame = useRef<View>(null);
  const near = useNear(frame, row, false);
  const [live, setLive] = useState(false);
  const progress = themeOf(theme, units);
  const { words, studied, known } = progress;
  const title = local(theme.title, lang);
  const note = progressOf(progress, lang);
  return (
    <PhotoKey
      testID={'theme-' + theme.id}
      accessibilityLabel={title + ' · ' + note}
      onPress={onOpen}
      onHoverIn={() => setLive(true)}
      onHoverOut={() => setLive(false)}
      frame={frame}
      part={known / words.length}
      picture={near ? <WordPicture name={theme.cover} live={live} style={ui.picture} /> : null}
      corner={
        studied === words.length ? (
          <Badge tone="gold">
            <Ionicons accessible={false} name="checkmark" size={18} color={c.goldInk} />
          </Badge>
        ) : null
      }
      style={ui.cover}
    >
      <Name>{title}</Name>
      <Note>{note}</Note>
    </PhotoKey>
  );
}

/** One theme: a lesson about it, and its words, which one adds here one by one or all at once. */
export function ThemePage({
  theme,
  units,
  lesson,
  begun,
  added,
  lang,
  reduced,
  covered,
  columns,
  grown,
  from,
  onScroll,
  onWord,
  onStudy,
  onStart,
  onClose,
}: {
  theme: Theme;
  units: AlbumUnit[];
  lesson: Lesson;
  /** The lesson has been left in the middle. */
  begun: boolean;
  /** Those of its words that the learner has added. */
  added: AlbumWord[];
  lang: Lang;
  reduced?: boolean;
  /** The page of a word lies over it. */
  covered: boolean;
  columns: number;
  /** The picture that turns into the page of its word, and back. */
  grown?: string;
  /** How far down the learner was. */
  from: number;
  onScroll: (y: number) => void;
  onWord: (name: string) => void;
  onStudy: (words: AlbumWord[], on: boolean) => void;
  onStart: () => void;
  onClose: () => void;
}) {
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  const wide = useWide();
  const scroller = useRef<Scroller>(null);
  const { playing, play } = usePlaying(scroller, theme.id);
  useWayBack(() => onClose());
  useKeys((key) => {
    if (key !== 'Escape' || covered) return;
    onClose();
    return true;
  });
  const start = useRef(from);
  useEffect(() => {
    if (start.current) scroller.current?.scrollTo({ y: start.current, animated: false });
  }, []);
  const progress = themeOf(theme, units);
  const { words } = progress;
  const missing = words.filter((w) => w.stage === 'asleep');
  // Here nothing sleeps: whoever begins the lesson learns the words of the theme.
  const batch = useMemo(
    () =>
      batchOf(lesson, units).map((w) =>
        w.stage === 'asleep'
          ? { ...w, stage: w.level ? ('known' as const) : ('fresh' as const) }
          : w
      ),
    [lesson, units]
  );
  const two = doubles(words.length, columns);
  // Some themes have two hundred words. Those on the first screen are there at once.
  const drawn = useDeferredValue(words.length, from ? words.length : FIRST);
  const choice = missing.length ? (
    <Key round={14} onPress={() => onStudy(missing, true)} style={ui.all}>
      <Ionicons accessible={false} name="add" size={21} color={c.ink} />
      <Text style={ui.allLabel}>
        {(missing.length === words.length
          ? tr('Добавить все ', 'Add all ')
          : tr('Добавить остальные ', 'Add the other ')) + missing.length}
      </Text>
    </Key>
  ) : added.length ? (
    <Key round={14} onPress={() => onStudy(added, false)} style={ui.all}>
      <Ionicons accessible={false} name="remove" size={21} color={c.ink} />
      <Text style={ui.allLabel}>
        {added.length === words.length
          ? tr('Убрать всю тему', 'Take off the whole theme')
          : tr('Убрать добавленные ', 'Take off the ') + added.length + tr('', ' you added')}
      </Text>
    </Key>
  ) : null;
  return (
    <View
      testID="theme-page"
      aria-hidden={covered}
      style={[StyleSheet.absoluteFill, ui.page, motion.appear]}
    >
      <View style={ui.head}>
        <Close label={tr('В словарь', 'Back to the dictionary')} onPress={onClose} />
        <View style={{ flex: 1 }}>
          <Text accessibilityRole="header" numberOfLines={1} style={[s.title, ui.title]}>
            {local(theme.title, lang)}
          </Text>
          <Text style={s.small}>{progressOf(progress, lang)}</Text>
        </View>
      </View>
      <ScrollView
        ref={scroller}
        style={s.body}
        contentContainerStyle={ui.content}
        scrollEventThrottle={100}
        onScroll={({ nativeEvent }) => onScroll(nativeEvent.contentOffset.y)}
      >
        <View style={ui.column}>
          {batch.length ? (
            <NextWords
              words={batch}
              begun={begun}
              quiet={covered || !!playing}
              {...{ lang, reduced }}
              onOpen={onWord}
              onStart={onStart}
            />
          ) : null}
          {choice ? <View style={wide && ui.wideChoice}>{choice}</View> : null}
          <View style={ui.grid}>
            {words.slice(0, drawn).map((w, i) => (
              <View key={w.pl} style={[ui.seat, { width: `${(two[i] ? 200 : 100) / columns}%` }]}>
                <WordTile
                  word={w}
                  lang={lang}
                  live={!covered && playing === w.pl}
                  first={i < 2 * columns}
                  large={two[i]}
                  grows={grown === w.pl}
                  choosing
                  scroller={scroller}
                  onOpen={onWord}
                  onLook={play}
                />
                <View style={[ui.corner, two[i] && ui.half]} pointerEvents="box-none">
                  <StudyMark
                    name={w.pl}
                    on={w.stage !== 'asleep'}
                    lang={lang}
                    onChange={(on) => onStudy([w], on)}
                  />
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const ui = StyleSheet.create({
  // Like the covers, the chips leave the screen at its edge.
  sections: { marginHorizontal: -16, flexGrow: 0 },
  chips: { gap: 8, paddingHorizontal: 16 },
  chip: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: 15,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: c.outline,
    backgroundColor: c.card,
  },
  checked: { borderColor: c.sound, backgroundColor: c.soundSoft },
  chipLabel: { fontSize: 16, lineHeight: 21, fontWeight: '700', color: c.muted },
  checkedLabel: { color: c.soundText },
  picture: { borderRadius: 0 },
  cover: { width: WIDTH },
  page: { zIndex: 3, backgroundColor: c.page },
  head: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    width: '100%',
    maxWidth: 792,
    alignSelf: 'center',
    paddingLeft: 6,
    paddingRight: 16,
    paddingVertical: 8,
  },
  title: { fontSize: 26, lineHeight: 33 },
  content: { paddingHorizontal: 16, paddingTop: 4, paddingBottom: 32 },
  column: { width: '100%', maxWidth: 760, alignSelf: 'center', gap: 16 },
  wideChoice: { alignSelf: 'flex-start' },
  all: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    minHeight: 48,
    paddingHorizontal: 18,
  },
  allLabel: { fontSize: 16, lineHeight: 21, fontWeight: '700' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -6 },
  seat: { paddingHorizontal: 6, paddingBottom: 16 },
  corner: { position: 'absolute', top: 0, left: 6, right: 6, alignItems: 'flex-end' },
  half: { right: '50%', marginRight: 6 },
});
