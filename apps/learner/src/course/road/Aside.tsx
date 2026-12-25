import React from 'react';
import { StyleSheet, View } from 'react-native';
import { s } from '../../concert/design';
import { actors, local, type Lang, type Lesson } from '../../concert/schema';
import { cast } from '../../mascots/cast';
import { Mascot } from '../../mascots/Mascot';
import { Key, MainKey } from '../../ui/Key';
import { web } from '../../ui/motion';
import { c } from '../../ui/paint';
import { Text } from '../../ui/Text';
import { look } from './road.ts';
import { Sign } from '../Signs';

const FACE = 62;
/** One that only says its name is a small card, so that the next house is not far away. */
const SMALL = 44;
/** No word is alone in the last line. */
export const even = web({ textWrap: 'pretty' });

/**
 * A lesson beside the road: an optional one, a call that can wait, or what is left after a week. It
 * never holds anybody up.
 */
export function Aside({
  lesson,
  tag,
  action,
  lang,
  done,
  short,
  wayOn,
  far,
  onOpen,
}: {
  lesson: Lesson;
  /** What kind of thing this is. */
  tag: string;
  /** What a press does. */
  action: string;
  lang: Lang;
  done?: boolean;
  /** It can wait, so it only says its name. */
  short?: boolean;
  /** Nothing on the page is more important now, so it has the main button. */
  wayOn?: boolean;
  /** Nobody can see it yet, so the face can come later. */
  far?: boolean;
  onOpen: () => void;
}) {
  const id = actors[lesson.actor];
  const { sign, ink, ground } = look(lesson.kind);
  const title = local(lesson.title, lang);
  const face = short ? SMALL : FACE;
  const round = { width: face, height: face, borderRadius: face / 2 };
  const content = (
    <>
      <View style={{ width: face, height: face }}>
        <View style={[ui.face, round, { backgroundColor: cast[id].color }]}>
          {far ? null : (
            <Mascot presenter={{ id, reduced: true }} size={face * 1.2} reaction="welcome" />
          )}
        </View>
        <View style={[ui.sign, short && ui.small, { backgroundColor: done ? c.gold : c[ground] }]}>
          <Sign
            name={done ? 'check' : sign}
            size={short ? 13 : 16}
            color={done ? c.goldInk : c[ink]}
          />
        </View>
      </View>
      <View style={ui.text}>
        <Text style={[s.tag, short && ui.smallTag]}>{tag}</Text>
        <Text style={s.name}>{title}</Text>
        {short ? null : <Text style={[s.small, even]}>{local(lesson.goal, lang)}</Text>}
      </View>
    </>
  );
  if (wayOn)
    return (
      <View style={ui.large}>
        <View style={ui.row}>{content}</View>
        <MainKey onPress={onOpen}>{action}</MainKey>
      </View>
    );
  return (
    <Key
      round={24}
      accessibilityLabel={[tag, title, action].join(' · ')}
      onPress={onOpen}
      style={[ui.row, ui.card, short && ui.smallCard]}
    >
      {content}
    </Key>
  );
}

const ui = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  card: { padding: 12 },
  large: {
    gap: 14,
    padding: 14,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: c.outline,
    backgroundColor: c.card,
  },
  smallCard: { gap: 13, paddingVertical: 7, paddingHorizontal: 10 },
  smallTag: { fontSize: 13, lineHeight: 17 },
  face: {
    overflow: 'hidden',
    alignItems: 'center',
    paddingTop: 3,
  },
  text: { flex: 1, gap: 2 },
  sign: {
    position: 'absolute',
    right: -6,
    bottom: -6,
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 3,
    borderColor: c.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  small: { right: -7, bottom: -5, width: 25, height: 25, borderRadius: 13, borderWidth: 2 },
});
