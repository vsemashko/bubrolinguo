import React, { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { cast } from '../../mascots/cast';
import { Mascot } from '../../mascots/Mascot';
import { Pill } from '../../ui/Key';
import { c } from '../../ui/paint';
import { Text } from '../../ui/Text';
import { polish } from './call-parts';
import { review, type Turn } from './call-steps';
import { s } from '../design';
import type { Session } from '../engine';
import { actors, local, type Actor, type Lang } from '../schema';
import type { useVoice } from '../voice';

/** A Polish line that can be played. */
function Playable({
  text,
  label,
  playing,
  quiet,
  onPlay,
}: {
  text: string;
  label: string;
  playing: boolean;
  /** It is only here to remind of the talk. */
  quiet?: boolean;
  onPlay: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label + ': ' + text}
      onPress={onPlay}
      style={({ pressed }) => [ui.line, pressed && { opacity: 0.6 }]}
    >
      <Text {...polish} style={[quiet ? s.text : s.name, { flex: 1 }]}>
        {text}
      </Text>
      <Ionicons name={playing ? 'stop-circle' : 'volume-high'} size={23} color={c.sound} />
    </Pressable>
  );
}

function TurnCard({
  turn,
  actor,
  lang,
  playing,
  onPlay,
}: {
  turn: Turn;
  actor: Actor;
  lang: Lang;
  /** The text that is being read now. */
  playing?: string;
  onPlay: (text: string) => void;
}) {
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  const { asked, text, note, sample, why } = turn;
  const id = actors[actor];
  // The tutor's remark comes first. Without it the sample is there to compare with.
  const [more, setMore] = useState(!note);
  const listen = tr('Послушать', 'Listen');
  const line = (words: string, quiet?: boolean) => (
    <Playable
      text={words}
      quiet={quiet}
      label={listen}
      playing={playing === words}
      onPlay={() => onPlay(words)}
    />
  );
  return (
    <View style={s.card}>
      <View style={s.row}>
        <View style={[ui.face, { backgroundColor: cast[id].color }]}>
          <Mascot presenter={{ id, reduced: true }} size={66} reaction="welcome" />
        </View>
        {line(asked[1], true)}
      </View>
      <View style={ui.mine}>
        <Text {...polish} selectable style={ui.said}>
          {text}
        </Text>
      </View>
      {note ? (
        <View style={ui.note}>
          <Ionicons name="sparkles" size={19} color={c.rightInk} style={{ marginTop: 2 }} />
          <Text selectable style={[s.text, { flex: 1 }]}>
            {note}
          </Text>
        </View>
      ) : null}
      {more ? (
        <View style={ui.sample}>
          <Text style={s.small}>{tr('Можно, например, так:', 'One way to say it:')}</Text>
          {line(sample)}
          <Text selectable style={s.small}>
            {local(why, lang)}
          </Text>
        </View>
      ) : (
        <Pill
          icon="bulb-outline"
          label={tr('Ещё вариант', 'Another way to say it')}
          onPress={() => setMore(true)}
          style={ui.more}
        />
      )}
    </View>
  );
}

/** The whole talk to read again, with a better way to say what was said. */
export function CallReview({
  session,
  lang,
  voice,
}: {
  session: Session;
  lang: Lang;
  /** The one of the whole page. Two would interrupt each other without noticing. */
  voice: ReturnType<typeof useVoice>;
}) {
  const { actor } = session.lesson;
  const playing = voice.activeLine?.[1];
  return review(session).map((turn, i) => (
    <TurnCard
      key={i}
      {...{ turn, actor, lang, playing }}
      onPlay={(text) => (text === playing ? voice.stop() : voice.speak([[actor, text]]))}
    />
  ));
}

const ui = StyleSheet.create({
  // The head and the shoulders of the one who has called.
  face: { width: 46, height: 46, borderRadius: 23, overflow: 'hidden', alignItems: 'center' },
  line: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 44 },
  mine: {
    alignSelf: 'flex-end',
    maxWidth: '88%',
    borderRadius: 20,
    borderBottomRightRadius: 6,
    paddingVertical: 9,
    paddingHorizontal: 15,
    backgroundColor: c.main,
  },
  said: { ...StyleSheet.flatten(s.name), color: c.mainInk },
  note: { flexDirection: 'row', gap: 10, borderRadius: 16, padding: 12, backgroundColor: c.right },
  sample: { gap: 3, borderTopWidth: 2, borderColor: c.outline, paddingTop: 10 },
  more: { alignSelf: 'flex-start', paddingHorizontal: 0 },
});
