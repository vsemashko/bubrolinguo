import React, { useContext } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { s } from '../../concert/design';
import type { Profile } from '../../concert/engine';
import { Pages } from '../../concert/Gloss';
import { actors, local, type Lang, type Lesson } from '../../concert/schema';
import { useVoice } from '../../concert/voice';
import { Mascot } from '../../mascots/Mascot';
import { Key, MainKey } from '../../ui/Key';
import { c, displaySmall } from '../../ui/paint';
import { Span, Text } from '../../ui/Text';
import { useWide } from '../../ui/Theme';
import { Marked, READER } from '../album/WordParts';
import { guideOf, type AtlasLesson, type AtlasUnit } from '../atlas.ts';
import { Window } from '../hub/Window';
import { Sign } from '../Signs';
import { Paper, Tape } from './Paper';
import { actionOf, hostOf, look } from './road.ts';

const ignore = () => undefined;
const plain = (text: string) => text.replaceAll('*', '');
/** What the lessons of a planned unit are, for they have no titles yet. */
const kinds: Record<string, [string, string]> = {
  words: ['Новые слова', 'New words'],
  grammar: ['Новая конструкция', 'New grammar'],
  story: ['История', 'A story'],
  mixed: ['Закрепление', 'Practice'],
  radio: ['Радио', 'Radio'],
  review: ['Повторение', 'Review'],
};

/**
 * What a unit is about, before or after one takes it: the phrases that matter, the grammar on the way,
 * its lessons and its words. A unit that is planned shows as much of that as is known.
 */
export function Guide({
  it,
  topic,
  profile,
  clips,
  onOpen,
  onClose,
}: {
  it: AtlasUnit;
  /** The number of its topic, for the line above the title. */
  topic: number;
  profile: Profile;
  clips: Record<string, string>;
  onOpen: (l: Lesson) => void;
  onClose: () => void;
}) {
  const { lang } = profile;
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  const wide = useWide();
  const pages = useContext(Pages);
  const voice = useVoice(ignore, clips);
  const saying = voice.speaking ? voice.activeLine?.[1] : undefined;
  const { unit, lessons } = it;
  const { expressions, words } = guideOf(it);
  const now = lessons.find((l) => l.state === 'now')?.lesson;
  const start = now && (() => onOpen(now));
  const host = actors[unit ? hostOf(unit) : 'teodor'];
  const beside = [unit?.call, unit?.extra].flatMap((l) => l ?? []);

  return (
    <Paper
      lang={lang}
      width={680}
      onClose={onClose}
      onEnter={start}
      foot={
        start ? (
          <MainKey onPress={start}>
            {local(actionOf('now', profile.sessions[now.id]), lang)} · {local(now.title, lang)}
          </MainKey>
        ) : undefined
      }
    >
      <Window id={host} below={26} style={ui.window}>
        <View style={ui.host}>
          <Mascot presenter={{ id: host, reduced: true }} size={150} reaction="welcome" />
        </View>
      </Window>
      {unit ? null : <Tape />}
      <View style={[ui.texts, wide && ui.wideTexts]}>
        <View style={{ gap: 5 }}>
          <Text style={s.tag}>
            {tr(`Тема ${topic} · Раздел ${it.n}`, `Topic ${topic} · Unit ${it.n}`)}
            {unit ? null : tr(' · строится', ' · being built')}
          </Text>
          <Text accessibilityRole="header" style={s.title}>
            {it.title ? local(it.title, lang) : ''}
          </Text>
          {it.goal ? <Text style={s.text}>{local(it.goal, lang)}</Text> : null}
        </View>

        {expressions.length ? (
          <Part title={tr('Главные фразы', 'Key phrases')}>
            {expressions.map((e) => {
              const text = plain(e.example);
              return (
                <Key
                  key={e.name}
                  round={18}
                  lip={3}
                  accessibilityLabel={text + ' · ' + tr('послушать', 'listen')}
                  onPress={() => voice.speak([[READER, text]])}
                  style={ui.phrase}
                >
                  <Ionicons
                    accessible={false}
                    name={saying === text ? 'volume-high' : 'volume-medium'}
                    size={24}
                    color={c.sound}
                  />
                  <View style={ui.grow}>
                    <Text style={s.text}>
                      <Marked text={e.example} />
                    </Text>
                    <Text style={s.small}>
                      {e.pl} – {local(e, lang)}
                    </Text>
                  </View>
                </Key>
              );
            })}
          </Part>
        ) : null}

        {it.grammar ? (
          <Part title={tr('Грамматика', 'Grammar')}>
            <View style={ui.rule}>
              <View style={ui.row}>
                <Sign name="grammar" size={24} color={c.rule} />
                <Text style={[s.text, ui.grow]}>
                  <Polish text={local(it.grammar, lang)} />
                </Text>
                {it.fresh ? <Text style={ui.fresh}>{tr('новое', 'new')}</Text> : null}
              </View>
              <Text style={s.text}>{it.example}</Text>
            </View>
          </Part>
        ) : null}

        <Part title={tr('Уроки', 'Lessons')}>
          <View style={ui.list}>
            {lessons.map((l, i) => (
              <Row
                key={i}
                {...{ l, lang }}
                last={i === lessons.length - 1}
                onOpen={l.lesson && (() => onOpen(l.lesson!))}
              />
            ))}
            {beside.map((l) => (
              <Row
                key={l.id}
                l={{ kind: l.kind, state: 'open', tasks: l.tasks.length, lesson: l }}
                lang={lang}
                onOpen={() => onOpen(l)}
              />
            ))}
          </View>
        </Part>

        {words.length ? (
          <Part title={tr('Ещё слова', 'More words')}>
            <View style={ui.words}>
              {words.map((w) => (
                <Pressable
                  key={w.pl}
                  accessibilityRole="button"
                  accessibilityLabel={w.pl + ' · ' + local(w, lang)}
                  onPress={() => pages?.open(w.pl)}
                  style={({ pressed }) => [ui.word, pressed && { backgroundColor: c.soft }]}
                >
                  <Text style={ui.polish}>{w.pl}</Text>
                  <Text style={s.small}>{local(w, lang)}</Text>
                </Pressable>
              ))}
            </View>
          </Part>
        ) : null}
      </View>
    </Paper>
  );
}

function Part({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={{ gap: 10 }}>
      <Text accessibilityRole="header" style={ui.part}>
        {title}
      </Text>
      {children}
    </View>
  );
}

/** An explanation in which the Polish words stand between asterisks. */
export const Polish = ({ text }: { text: string }) => (
  <>
    {text.split('*').map((part, i) =>
      i % 2 ? (
        <Span key={i} style={ui.polish}>
          {part}
        </Span>
      ) : (
        part
      )
    )}
  </>
);

/** One lesson in a list: its sign, its name, and whether it is done. */
function Row({
  l: { kind, state, tasks, lesson },
  lang,
  last = false,
  onOpen,
}: {
  l: AtlasLesson;
  lang: Lang;
  last?: boolean;
  onOpen?: () => void;
}) {
  const { sign, ink, ground } = look(kind, last);
  const done = state === 'done';
  const planned = state === 'planned';
  const [ru, en] = last ? ['Итог раздела', 'Unit test'] : (kinds[kind] ?? kinds.mixed);
  const title = lesson ? local(lesson.title, lang) : lang === 'ru' ? ru : en;
  const count = lang === 'ru' ? tasks + ' заданий' : tasks + ' exercises';
  return (
    <Pressable
      accessibilityRole={onOpen ? 'button' : undefined}
      disabled={!onOpen}
      onPress={onOpen}
      style={({ pressed }) => [ui.lesson, pressed && { backgroundColor: c.soft }]}
    >
      <View
        style={[
          ui.disc,
          { backgroundColor: done ? c.gold : state === 'now' ? c.main : c[ground] },
          planned && ui.chalk,
        ]}
      >
        <Sign
          name={sign}
          size={20}
          color={done ? c.goldInk : state === 'now' ? c.mainInk : planned ? c.muted : c[ink]}
        />
      </View>
      <View style={ui.grow}>
        <Text style={s.name}>{title}</Text>
        <Text style={s.small}>{lesson ? local(lesson.goal, lang) : count}</Text>
      </View>
      {done ? <Sign name="check" size={18} color={c.goldText} /> : null}
    </Pressable>
  );
}

const ui = StyleSheet.create({
  window: { height: 150 },
  host: { position: 'absolute', left: 0, right: 0, bottom: -10, alignItems: 'center' },
  texts: { gap: 26, paddingHorizontal: 16, paddingTop: 18, paddingBottom: 26 },
  wideTexts: { paddingHorizontal: 32, paddingTop: 24, paddingBottom: 34 },
  part: { fontSize: 19, lineHeight: 26, ...displaySmall, color: c.ink },
  grow: { flex: 1 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  phrase: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12 },
  rule: { gap: 8, padding: 14, borderRadius: 18, backgroundColor: c.ruleSoft },
  fresh: {
    paddingHorizontal: 9,
    paddingVertical: 2,
    borderRadius: 9,
    overflow: 'hidden',
    fontSize: 14,
    lineHeight: 19,
    fontWeight: '800',
    color: c.goldInk,
    backgroundColor: c.gold,
  },
  polish: { fontWeight: '800', color: c.ink },
  list: { marginHorizontal: -8 },
  lesson: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 7,
    paddingHorizontal: 8,
    borderRadius: 14,
  },
  disc: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chalk: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: c.edge,
  },
  words: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  word: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: c.outline,
    backgroundColor: c.card,
  },
});
