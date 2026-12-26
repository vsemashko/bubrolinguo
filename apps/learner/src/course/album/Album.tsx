import React, { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { s } from '../../concert/design';
import type { Profile } from '../../concert/engine';
import { Pages } from '../../concert/Gloss';
import { hasKeys } from '../../concert/keys';
import { actors, type Lesson } from '../../concert/schema';
import { useReducedMotion } from '../../mascots/motion';
import { web } from '../../ui/motion';
import { go } from '../../ui/go';
import { doubles as lookalikes } from '../../ui/Picture';
import { Key } from '../../ui/Key';
import { Text } from '../../ui/Text';
import { useWide } from '../../ui/Theme';
import { Companion, Filters, Search, UnitHead } from './AlbumParts';
import {
  album,
  batchOf,
  doubles,
  firstOf,
  search,
  shelves,
  themeOf,
  wordFinder,
  type AlbumWord,
  type Filter,
  type Found,
} from './collection';
import type { Topic } from '../course';
import { NextWords } from './NextWords';
import { returnTo, usePlaying } from '../onstage';
import { added } from '../study';
import { themeById, type Section } from '../themes/index';
import { HundredRow, ThemePage, ThemeRow } from './Themes';
import { lessonOf, lessonWith } from '../word-lesson';
import { WordPage } from './WordPage';
import { WordTile } from './WordTile';

/** Where the learner has left the album. A lesson closes it, and afterwards it opens there again. */
const place = {
  filter: 'all' as Filter,
  text: '',
  word: undefined as string | undefined,
  y: 0,
  section: undefined as Section | undefined,
  /** The parts whose words are all on the shelf. */
  whole: [] as string[],
  /** The page of a theme lies over the album, and the learner is somewhere on it. */
  theme: undefined as string | undefined,
  themeY: 0,
};

/** The dictionary: living pictures of all words, unit by unit. */
export function Album({
  topics,
  profile,
  clips,
  lesson,
  now,
  onOpen,
  onPath,
  onStudy,
}: {
  /** With the words that only the themes have. */
  topics: Topic[];
  profile: Profile;
  clips: Record<string, string>;
  /** Ten words to learn. */
  lesson: Lesson;
  /** When the words were last counted. */
  now: number;
  onOpen: (l: Lesson) => void;
  /** Back to the lessons, as long as all words are asleep. */
  onPath: () => void;
  /** Words to learn from now on, or not any more. */
  onStudy: (words: AlbumWord[], on: boolean) => void;
}) {
  const { lang } = profile;
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  const reduced = useReducedMotion();
  const wide = useWide();
  const { width } = useWindowDimensions();
  const columns = wide ? 4 : width >= 560 ? 3 : 2;
  const scroller = useRef<ScrollView>(null);
  const [filter, setFilter] = useState(place.filter);
  const [text, setText] = useState(place.text);
  const [word, setWord] = useState(place.word);
  const [themeId, setTheme] = useState(place.theme);
  const [section, setSection] = useState(place.section);
  const [whole, setWhole] = useState(place.whole);
  const theme = themeById(themeId);
  /** The picture that has grown into a page. On the way back it finds its place again. */
  const [grown, setGrown] = useState<{ name?: string; dealt: boolean }>({
    name: place.word,
    dealt: false,
  });
  useEffect(() => {
    Object.assign(place, { filter, text, word, section, whole, theme: themeId });
  }, [filter, text, word, section, whole, themeId]);
  useEffect(() => {
    if (place.y) scroller.current?.scrollTo({ y: place.y, animated: false });
  }, []);
  const last = useRef(word);
  useEffect(() => {
    if (last.current && !word && !grown.dealt) returnTo(last.current);
    last.current = word;
  }, [word, grown]);

  const units = useMemo(() => album(topics, profile, now, lookalikes), [topics, profile, now]);
  const forms = useMemo(() => Object.assign({}, ...topics.map((t) => t.forms)), [topics]);
  const find = useMemo(() => search(units, forms), [units, forms]);
  const found = useMemo(() => find(text), [find, text]);
  const shown = useMemo(() => shelves(units, filter), [units, filter]);
  // The first unit is there at once, and the others follow. After a lesson, all of them have to be
  // there, because the learner comes back to the same place.
  const drawn = useDeferredValue(shown, place.y ? shown : shown.slice(0, 1));
  const batch = useMemo(() => batchOf(lesson, units), [lesson, units]);
  const pageOf = useMemo(() => wordFinder(topics), [topics]);
  const { playing, play } = usePlaying(scroller, filter + text);

  const open = useCallback((name: string, dealt = false) => {
    setGrown({ name, dealt });
    go('up', () => setWord(name));
  }, []);
  const look = useCallback((name: string) => open(name), [open]);
  const deal = useCallback((name: string) => open(name, true), [open]);
  /** The words lie in the album one after another, and its pages turn the way to the new one. */
  function turn(name: string) {
    const order = theme?.words.includes(name)
      ? theme.words
      : units.flatMap((u) => u.words.map((w) => w.pl));
    go(order.indexOf(name) < order.indexOf(word!) ? 'back' : 'forward', () => {
      setGrown({ name, dealt: false });
      setWord(name);
    });
  }
  /** From the page of a word to one of its themes, which begins at its top. */
  function openTheme(id: string) {
    go('down', () => {
      if (id !== themeId) place.themeY = 0;
      setGrown({ name: undefined, dealt: false });
      setTheme(id);
      setWord(undefined);
    });
  }
  const awake = units.some((u) => u.words.some((w) => w.stage !== 'asleep'));
  const searching = !!text.trim();

  function grid(words: Found[], first: boolean) {
    const two = doubles(words.length, columns);
    return (
      <View style={ui.grid}>
        {words.map((w, i) => (
          <View key={w.pl} style={[ui.seat, { width: `${(two[i] ? 200 : 100) / columns}%` }]}>
            <WordTile
              word={w}
              lang={lang}
              live={!word && playing === w.pl}
              first={first && i < 2 * columns}
              large={two[i]}
              grows={!word && !theme && grown.name === w.pl && !grown.dealt}
              scroller={scroller}
              onOpen={look}
              onLook={play}
            />
          </View>
        ))}
      </View>
    );
  }

  const field = (
    <Search {...{ text, lang }} onText={setText} onSubmit={() => found[0] && open(found[0].pl)} />
  );
  const themed = useMemo(
    () => theme && lessonOf(topics, profile, now, theme, lookalikes),
    [theme, topics, profile, now]
  );
  return (
    <View style={s.body}>
      {theme && themed ? (
        <ThemePage
          key={theme.id}
          lesson={themed}
          begun={!!profile.sessions[themed.id]}
          added={added(themeOf(theme, units).words, profile)}
          covered={!!word}
          grown={!word ? grown.name : undefined}
          from={place.themeY}
          onScroll={(y) => (place.themeY = y)}
          onWord={look}
          onStart={() => onOpen(themed)}
          onClose={() => {
            place.themeY = 0;
            setTheme(undefined);
          }}
          {...{ theme, units, lang, reduced, columns, onStudy }}
        />
      ) : null}
      <ScrollView
        ref={scroller}
        aria-hidden={!!theme}
        style={[s.body, !!theme && ui.behind]}
        contentContainerStyle={[ui.page, wide && ui.widePage]}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        scrollEventThrottle={100}
        onScroll={({ nativeEvent }) => (place.y = nativeEvent.contentOffset.y)}
      >
        <View style={ui.column}>
          {wide ? (
            <View style={ui.title}>
              <Text accessibilityRole="header" style={[s.title, ui.heading]}>
                {tr('Словарь', 'Dictionary')}
              </Text>
              <View style={{ flex: 1 }}>{field}</View>
            </View>
          ) : (
            field
          )}
          {searching || !batch.length ? null : (
            <NextWords
              words={batch}
              begun={!!profile.sessions[lesson.id]}
              quiet={!!word || !!theme || !!playing}
              grown={!word && !theme && grown.dealt ? grown.name : undefined}
              {...{ lang, reduced }}
              onOpen={deal}
              onStart={awake ? () => onOpen(lesson) : onPath}
            />
          )}
          {searching ? null : (
            <>
              <HundredRow {...{ units, lang }} onOpen={(t) => setTheme(t.id)} />
              <ThemeRow
                {...{ units, lang, section }}
                onSection={setSection}
                onOpen={(t) => setTheme(t.id)}
              />
            </>
          )}
          {searching || !awake ? null : (
            <Filters value={filter} onValue={setFilter} {...{ units, lang }} />
          )}
        </View>
        {searching ? (
          <View style={ui.column}>
            {grid(found, true)}
            {!found.length || (hasKeys && found.length <= columns) ? (
              <Companion
                id={actors.szarlotka}
                doing="search"
                reduced={reduced}
                said={outcome(found.length, tr)}
              />
            ) : null}
          </View>
        ) : shown.length ? (
          drawn.map((u, i) => {
            const words = firstOf(u, 2 * columns, whole);
            const more = u.words.length - words.length;
            return (
              <View key={u.unit.id} style={ui.unit}>
                <UnitHead unit={u.n ? units.find(({ unit }) => unit === u.unit)! : u} lang={lang} />
                {grid(words, i === 0)}
                {more ? (
                  <Key round={14} onPress={() => setWhole([...whole, u.unit.id])} style={ui.more}>
                    <Text style={ui.moreLabel}>
                      {tr('Показать ещё ', 'Show ') + more + tr('', ' more')}
                    </Text>
                  </Key>
                ) : null}
              </View>
            );
          })
        ) : (
          <Companion id={actors.rudek} doing="read" reduced={reduced} said={nothing(filter, tr)} />
        )}
      </ScrollView>
      {word ? (
        <Pages.Provider value={{ find: (form) => without(pageOf(form), word), open: turn }}>
          <WordPage
            name={word}
            theme={theme?.words}
            lessonFor={(name) => lessonWith(topics, profile, now, name, lookalikes)}
            {...{ units, forms, topics, profile, clips, now, reduced, onStudy }}
            onWord={turn}
            onTheme={openTheme}
            onClose={(moved) => {
              const close = () => setWord(undefined);
              if (moved) close();
              else go('down', close);
            }}
            onOpen={onOpen}
          />
        </Pages.Provider>
      ) : null}
    </View>
  );
}

/** A word on its own page does not lead to itself. */
const without = (page: string | undefined, word: string) => (page === word ? undefined : page);

type Tr = (ru: string, en: string) => string;
/** What a search has brought. Enter opens the first word, so nobody has to reach for the mouse. */
function outcome(found: number, tr: Tr) {
  if (!found)
    return tr(
      'Такого слова здесь нет. Попробуй только его начало или перевод.',
      'That word isn’t here. Try just the beginning, or a translation.'
    );
  if (found > 1)
    return tr('Нажми Enter, и откроется первое.', 'Press Enter to open the first one.');
  return tr('Нашлось! Нажми Enter, и оно откроется.', 'Found it! Press Enter to open.');
}

/** Why there are no words of one kind. */
function nothing(filter: Filter, tr: Tr) {
  if (filter === 'due')
    return tr('Всё на месте, вспоминать пока нечего.', 'Nothing to recall right now. All is well.');
  if (filter === 'fresh')
    return tr(
      'Новых слов пока нет. Их разбудит следующий урок, или загляни в темы.',
      'No new words for now. The next lesson will wake more, or have a look at the themes.'
    );
  return tr(
    'Здесь поселятся слова, которые уже запомнились.',
    'The words you’ve learned will live here.'
  );
}

const ui = StyleSheet.create({
  // It keeps its place, but nothing in it can be reached.
  behind: web({ visibility: 'hidden' }),
  // The ring around the search field needs a little room above it.
  page: { paddingHorizontal: 16, paddingTop: 6, paddingBottom: 32, gap: 16 },
  widePage: { paddingTop: 20, gap: 20 },
  column: { width: '100%', maxWidth: 760, alignSelf: 'center', gap: 12 },
  unit: { width: '100%', maxWidth: 760, alignSelf: 'center', gap: 8 },
  title: { flexDirection: 'row', alignItems: 'center', gap: 24 },
  heading: { fontSize: 28, lineHeight: 36 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -6 },
  seat: { paddingHorizontal: 6, paddingBottom: 16 },
  more: { minHeight: 48, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  moreLabel: { fontSize: 16, lineHeight: 21, fontWeight: '700' },
});
