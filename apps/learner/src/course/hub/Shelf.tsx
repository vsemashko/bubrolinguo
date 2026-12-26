import React, { useRef, useState } from 'react';
import { StyleSheet, View, type ScrollView } from 'react-native';
import { castOf } from '../../concert/finish/opening-facts';
import { actors, local, type Lang, type Lesson } from '../../concert/schema';
import type { MascotId } from '../../mascots/assignment';
import { cast } from '../../mascots/cast';
import { Mascot } from '../../mascots/Mascot';
import { hasPicture } from '../../ui/Picture';
import { covers } from '../covers';
import { useNear } from '../onstage';
import { Name, Note, PhotoKey } from './PhotoKey';
import { Row } from './Row';
import { CallerCover, Cover } from './Window';
import { WordPicture } from '../album/WordPicture';

const WIDTH = 200;

/** Lessons side by side, with a cover each. */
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
  const row = useRef<ScrollView>(null);
  return (
    <Row title={title} count={lessons.length} width={WIDTH} lang={lang} row={row}>
      {lessons.map((l) => (
        <LessonCover key={l.id} {...{ lang, onOpen, row }} lesson={l} note={note(l)} />
      ))}
    </Row>
  );
}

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
  if (!cast.length) cast.push(actors[l.actor]);
  // Until it is drawn, one sees the room and those who talk there.
  const cover = covers[l.id.replace(/^after-/, '')];
  const picture = hasPicture(cover) ? cover : undefined;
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
      <Name>{title}</Name>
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
