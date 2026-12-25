import React, { useRef, useState, type ReactNode } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  View,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { s } from '../../concert/design';
import { tied } from '../../concert/finish/finish-facts';
import { hasKeys } from '../../concert/keys';
import { castOf } from '../../concert/finish/opening-facts';
import { actors, local, type Lang, type Lesson } from '../../concert/schema';
import type { MascotId } from '../../mascots/assignment';
import { cast } from '../../mascots/cast';
import { Mascot } from '../../mascots/Mascot';
import { web } from '../../ui/motion';
import { c, display } from '../../ui/paint';
import { hasPicture } from '../../ui/Picture';
import { Text } from '../../ui/Text';
import { useWide } from '../../ui/Theme';
import { covers } from '../covers';
import { useNear } from '../onstage';
import { Name, Note, PhotoKey } from './PhotoKey';
import { CallerCover, Cover } from './Window';
import { WordPicture } from '../album/WordPicture';

const WIDTH = 200;
const GAP = 12;

/** Lessons side by side, with a cover each. The row goes on beyond the edge of the screen. */
export function Shelf({
  title,
  lessons,
  note,
  lang,
  onOpen,
}: {
  title: string;
  lessons: Lesson[];
  note: (l: Lesson) => string;
  lang: Lang;
  onOpen: (l: Lesson) => void;
}) {
  const wide = useWide();
  const row = useRef<ScrollView>(null);
  const x = useRef(0);
  const [ends, setEnds] = useState({ first: true, last: false });
  function onScroll({ nativeEvent }: NativeSyntheticEvent<NativeScrollEvent>) {
    const { contentOffset, contentSize, layoutMeasurement } = nativeEvent;
    x.current = contentOffset.x;
    const first = x.current < 4;
    const last = x.current + layoutMeasurement.width > contentSize.width - 4;
    if (first !== ends.first || last !== ends.last) setEnds({ first, last });
  }
  const push = (way: 1 | -1) =>
    row.current?.scrollTo({ x: Math.max(0, x.current + way * 2 * (WIDTH + GAP)), animated: true });
  const arrow = (way: 1 | -1, label: string, done: boolean): ReactNode => (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label + ' · ' + title}
      disabled={done}
      onPress={() => push(way)}
      style={({ pressed }) => [ui.arrow, (pressed || done) && { opacity: done ? 0.35 : 0.6 }]}
    >
      <Ionicons
        accessible={false}
        name={way > 0 ? 'chevron-forward' : 'chevron-back'}
        size={20}
        color={c.muted}
      />
    </Pressable>
  );
  return (
    <View style={{ gap: 12 }}>
      <View style={ui.head}>
        <Text accessibilityRole="header" style={[s.name, ui.title]}>
          {title}
        </Text>
        {hasKeys && lessons.length > 3 ? (
          <>
            {arrow(-1, lang === 'ru' ? 'Назад' : 'Back', ends.first)}
            {arrow(1, lang === 'ru' ? 'Дальше' : 'More', ends.last)}
          </>
        ) : null}
      </View>
      <ScrollView
        ref={row}
        horizontal
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={50}
        onScroll={onScroll}
        style={[ui.row, wide && soft(ends)]}
        contentContainerStyle={ui.covers}
      >
        {lessons.map((l) => (
          <LessonCover key={l.id} {...{ lang, onOpen, row }} lesson={l} note={note(l)} />
        ))}
      </ScrollView>
    </View>
  );
}

/** On a laptop the row ends in the middle of the page, so its edges are soft where it goes on. */
const soft = ({ first, last }: { first: boolean; last: boolean }) =>
  web({
    maskImage: `linear-gradient(to right, ${first ? '#000' : 'transparent'}, #000 16px 94%, ${last ? '#000' : 'transparent'})`,
  });

function LessonCover({
  lesson: l,
  note,
  lang,
  row,
  onOpen,
}: {
  lesson: Lesson;
  note: string;
  lang: Lang;
  row: React.RefObject<ScrollView | null>;
  onOpen: (l: Lesson) => void;
}) {
  const frame = useRef<View>(null);
  const near = useNear(frame, row, false);
  const [live, setLive] = useState(false);
  const title = local(l.title, lang);
  const cast = castOf(l, 2).map((actor) => actors[actor]);
  // Until it is drawn, one sees the room and those who talk there.
  const picture = hasPicture(covers[l.id]) ? covers[l.id] : undefined;
  return (
    <PhotoKey
      accessibilityLabel={title + ' · ' + note}
      onPress={() => onOpen(l)}
      onHoverIn={() => setLive(true)}
      onHoverOut={() => setLive(false)}
      frame={frame}
      picture={
        !near ? null : picture ? (
          <WordPicture name={picture} live={live} style={ui.picture} />
        ) : l.kind === 'call' ? (
          <CallerCover id={actors[l.actor]} />
        ) : (
          <Cover id={actors[l.actor]} cast={cast} />
        )
      }
      style={ui.cover}
    >
      <Name>{tied(title)}</Name>
      <View style={ui.about}>
        {picture ? <Faces of={cast} /> : null}
        <Note>{note}</Note>
      </View>
    </PhotoKey>
  );
}

/** Who talks in it. */
const Faces = ({ of }: { of: MascotId[] }) => (
  <View aria-hidden style={ui.faces}>
    {of.map((id, i) => (
      <View key={id} style={[ui.face, i > 0 && ui.behind, { backgroundColor: cast[id].color }]}>
        <Mascot presenter={{ id, reduced: true }} size={34} reaction="welcome" />
      </View>
    ))}
  </View>
);

const ui = StyleSheet.create({
  head: { flexDirection: 'row', alignItems: 'center', minHeight: 32 },
  title: { flex: 1, ...display },
  arrow: {
    width: 44,
    height: 44,
    marginVertical: -6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // The covers leave the screen at its edge, and not before.
  row: { marginHorizontal: -16 },
  covers: { gap: GAP, paddingHorizontal: 16, alignItems: 'stretch' },
  cover: { width: WIDTH },
  picture: { borderRadius: 0 },
  about: { flexDirection: 'row', alignItems: 'center', gap: 7, paddingTop: 2 },
  faces: { flexDirection: 'row' },
  face: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    overflow: 'hidden',
    boxShadow: '0 0 0 2px var(--page)',
  },
  behind: { marginLeft: -6 },
});
