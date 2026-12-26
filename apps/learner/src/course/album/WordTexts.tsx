import React, { useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { s } from '../../concert/design';
import { actors, local, type Actor, type Lang, type Line } from '../../concert/schema';
import { Spoken } from '../../concert/Spoken';
import { load, save } from '../../concert/store';
import type { useVoice } from '../../concert/voice';
import { cast } from '../../mascots/cast';
import { Mascot } from '../../mascots/Mascot';
import { Key, Pill, type Glyph } from '../../ui/Key';
import { motion, web } from '../../ui/motion';
import { c, displaySmall } from '../../ui/paint';
import { Span, Text } from '../../ui/Text';
import { origin, tellers, type AlbumWord } from './collection';
import { marked, type Entry, type Forms, type Phrase } from '../dictionary';
import { FormsTable } from './FormsTable';
import { Marked, READER, type Say } from './WordParts';

/** Keep the spelling on screen. Only the marked shortcut is read out in full. */
function spokenText(phrase: string, expansion?: string) {
  const [before, form, after] = marked(phrase);
  return before + (expansion ?? form) + after;
}

/** What a word is, how it changes, who says it, what it stands with, and where one goes wrong. */
export function WordTexts({
  word,
  page,
  forms,
  lang,
  reduced,
  voice,
  say,
  gloss,
}: {
  word: AlbumWord;
  page: Entry;
  forms?: Forms;
  lang: Lang;
  reduced?: boolean;
  voice: ReturnType<typeof useVoice>;
  say: Say;
  gloss: Glosses;
}) {
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  const speaking = voice.speaking ? voice.activeLine?.[1] : undefined;
  const inText = word.readingInText ?? word.expansion;
  const read = (text: string) => spokenText(text, inText);
  const reading = page.uses.some((use) => read(use.pl) === speaking);
  const [translated, setTranslated] = useChoice('translated');
  const story = origin(word);
  const [teach, ...faces] = tellers(
    [word.example, ...page.examples.map((p) => p.pl)],
    word.pl.length,
    story?.actor
  );
  function sentence(actor: Actor, phrase: string, meaning?: string) {
    const text = read(phrase);
    const line: Line = [actor, text];
    return (
      <View key={phrase}>
        <Spoken
          {...{ line, reduced }}
          talking={speaking === text}
          reached={voice.reached}
          onPlay={() => voice.speak([line])}
        >
          {(upTo) => <Glossed text={phrase} {...{ gloss, upTo }} spokenLength={inText?.length} />}
        </Spoken>
        {translated && meaning ? (
          <Text selectable style={[s.small, ui.prose, ui.subtitle, motion.appear]}>
            {meaning}
          </Text>
        ) : null}
      </View>
    );
  }
  return (
    <>
      <Meaning plain={page.plain} {...{ lang, gloss }} />
      <Section
        title={word.expansion ? tr('Как пишут', 'In messages') : usesTitle(word.kind, forms, tr)}
        side={
          <Pill
            icon={reading ? 'stop' : 'volume-medium'}
            color={c.soundText}
            label={reading ? tr('Стоп', 'Stop') : tr('Послушать', 'Listen')}
            onPress={() =>
              reading
                ? voice.stop()
                : voice.speak(page.uses.map((use): Line => [READER, read(use.pl)]))
            }
            style={ui.side}
          />
        }
      >
        <Uses uses={page.uses} lang={lang} speaking={speaking} say={say} read={read} />
        {forms ? <AllForms {...{ name: word.pl, forms, lang, say }} /> : null}
      </Section>
      <Section
        title={tr('В жизни', 'In real life')}
        side={
          <Toggle
            icon="language"
            label={tr('Перевод', 'Translation')}
            on={translated}
            onChange={setTranslated}
          />
        }
      >
        {page.examples.map((p, i) => sentence(faces[i], p.pl, p[lang]))}
        {word.unit.lessons.length ? (
          <Text style={[s.small, ui.source]}>
            {story
              ? tr('Из урока «', 'From the lesson “') +
                local(story.lesson.title, lang) +
                tr('»', '”')
              : tr('Из урока', 'From a lesson')}
          </Text>
        ) : null}
        {sentence(teach, word.example)}
      </Section>
      {page.together?.length ? (
        <Section title={tr('Часто вместе', 'Often together')}>
          <View style={ui.together}>
            {page.together.map((p) => (
              <Key
                key={p.pl}
                lip={3}
                round={14}
                tone={speaking === read(p.pl) ? 'chosen' : 'plain'}
                onPress={() => say(read(p.pl))}
                style={ui.chip}
              >
                <Text style={ui.pair}>
                  <Marked text={p.pl} />
                </Text>
                <Text style={s.small}>{p[lang]}</Text>
              </Key>
            ))}
          </View>
        </Section>
      ) : null}
      {page.careful ? <Careful text={page.careful[lang]} lang={lang} /> : null}
    </>
  );
}

function usesTitle(
  kind: 'noun' | 'verb' | 'other',
  forms: Forms | undefined,
  tr: (ru: string, en: string) => string
) {
  if (forms && (kind !== 'other' || forms.kind !== 'verb'))
    return tr('Как меняется', 'How it changes');
  return tr('Как говорят', 'How people say it');
}

function Section({
  title,
  side,
  children,
}: {
  title: string;
  side?: ReactNode;
  children: ReactNode;
}) {
  return (
    <View style={ui.section}>
      <View style={ui.heading}>
        <Text accessibilityRole="header" style={ui.title}>
          {title}
        </Text>
        {side}
      </View>
      {children}
    </View>
  );
}

/** What the learner likes to see on every page. It is remembered. */
function useChoice(name: string) {
  const key = 'bubrolinguo:dictionary:' + name;
  const [on, setOn] = useState(() => {
    try {
      return load(key) === 'yes';
    } catch {
      return false;
    }
  });
  function choose(value: boolean) {
    setOn(value);
    try {
      save(key, value ? 'yes' : 'no');
    } catch {
      // The choice lasts until the page is closed.
    }
  }
  return [on, choose] as const;
}

function Toggle({
  icon,
  label,
  on,
  onChange,
}: {
  icon: Glyph;
  label: string;
  on: boolean;
  onChange: (on: boolean) => void;
}) {
  return (
    <Pressable
      accessibilityRole="switch"
      aria-checked={on}
      accessibilityLabel={label}
      onPress={() => onChange(!on)}
      style={[ui.toggle, motion.key, on ? { backgroundColor: c.soft } : ui.side]}
    >
      <Ionicons accessible={false} name={icon} size={18} color={on ? c.ink : c.muted} />
      <Text style={[s.small, on && { color: c.ink }]}>{label}</Text>
      {on ? <Ionicons accessible={false} name="checkmark" size={17} color={c.ink} /> : null}
    </Pressable>
  );
}

type Glosses = (text: string, upTo?: number) => ReactNode;
/** A phrase whose other words can be translated by a tap. `upTo`: what the voice has read of it. */
function Glossed({
  text,
  gloss,
  upTo = Infinity,
  spokenLength,
}: {
  text: string;
  gloss: Glosses;
  upTo?: number;
  spokenLength?: number;
}) {
  const [before, form, after] = marked(text);
  // A comma never begins a line.
  const stop = /^[^\s\p{L}]*/u.exec(after)![0];
  return (
    <>
      {gloss(before, upTo)}
      <Span style={[ui.marked, before.length >= upTo && ui.waits]}>
        <Span style={ui.form}>{form}</Span>
        {stop}
      </Span>
      {gloss(
        after.slice(stop.length),
        upTo - before.length - (spokenLength ?? form.length) - stop.length
      )}
    </>
  );
}

/** What the word is, in the learner's language or in easy Polish. */
function Meaning({ plain, lang, gloss }: { plain: Entry['plain']; lang: Lang; gloss: Glosses }) {
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  const [polish, setPolish] = useChoice('polish');
  const option = (label: string, value: boolean) => (
    <Pressable
      accessibilityRole="radio"
      aria-checked={polish === value}
      onPress={() => setPolish(value)}
      style={ui.option}
    >
      <View style={[ui.thumb, motion.key, polish === value && ui.chosen]}>
        <Text style={[s.small, polish === value && { color: c.ink }]}>{label}</Text>
      </View>
    </Pressable>
  );
  return (
    <Section
      title={tr('Что это', 'What it is')}
      side={
        <View accessibilityRole="radiogroup" style={ui.switch}>
          {option(tr('По-русски', 'In English'), false)}
          {option('Po polsku', true)}
        </View>
      }
    >
      <Text key={String(polish)} selectable style={[s.text, ui.prose, motion.appear]}>
        {polish ? gloss(plain.pl) : plain[lang]}
      </Text>
    </Section>
  );
}

/** Short phrases that show how the word changes. Each can be heard. */
function Uses({
  uses,
  lang,
  speaking,
  say,
  read,
}: {
  read: (text: string) => string;
  uses: Phrase[];
  lang: Lang;
  speaking?: string;
  say: Say;
}) {
  return (
    <View style={ui.uses}>
      {uses.map((use, i) => {
        const text = read(use.pl);
        return (
          <Pressable
            key={use.pl}
            accessibilityRole="button"
            accessibilityLabel={text + ' – ' + use[lang]}
            onPress={() => say(text)}
            style={({ pressed }) => [
              ui.use,
              motion.key,
              i > 0 && ui.ruled,
              (pressed || speaking === text) && { backgroundColor: c.soundSoft },
            ]}
          >
            <Text style={ui.phrase}>
              <Marked text={use.pl} />
            </Text>
            <Text style={s.small}>{use[lang]}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

function AllForms(props: { name: string; forms: Forms; lang: Lang; say: Say }) {
  const [open, setOpen] = useState(false);
  const label = props.lang === 'ru' ? 'Все формы' : 'All forms';
  return (
    <View style={{ gap: 12 }}>
      <Key aria-expanded={open} onPress={() => setOpen(!open)} lip={3} round={14} style={ui.all}>
        <Text style={ui.allText}>{label}</Text>
        <Ionicons
          accessible={false}
          name={open ? 'chevron-up' : 'chevron-down'}
          size={20}
          color={c.muted}
        />
      </Key>
      {open ? (
        <View style={[ui.tables, motion.appear]}>
          <Text style={s.small}>
            {props.lang === 'ru' ? 'Нажми на форму, чтобы услышать.' : 'Tap a form to hear it.'}
          </Text>
          <FormsTable {...props} />
        </View>
      ) : null}
    </View>
  );
}

/** The professor knows where everybody goes wrong. */
function Careful({ text, lang }: { text: string; lang: Lang }) {
  const id = actors.professor;
  return (
    <View style={ui.careful}>
      <View style={[ui.face, { backgroundColor: cast[id].color }]}>
        <Mascot presenter={{ id, reduced: true }} size={84} reaction="talk" />
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <Text accessibilityRole="header" style={[ui.title, { color: c.goldText }]}>
          {lang === 'ru' ? 'Осторожно' : 'Watch out'}
        </Text>
        <Text selectable style={[s.text, ui.prose]}>
          {text}
        </Text>
      </View>
    </View>
  );
}

const ui = StyleSheet.create({
  section: { gap: 12 },
  heading: { flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 32 },
  title: { flexGrow: 1, flexShrink: 1, fontSize: 18, lineHeight: 24, ...displaySmall },
  // Its words end where the cards below end.
  side: { marginRight: -12 },
  toggle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    minHeight: 44,
    paddingHorizontal: 12,
    borderRadius: 14,
  },
  switch: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 38,
    paddingHorizontal: 2,
    borderRadius: 14,
    backgroundColor: c.soft,
  },
  // Larger under the finger than it looks.
  option: { height: 44, justifyContent: 'center' },
  thumb: {
    height: 34,
    paddingHorizontal: 9,
    justifyContent: 'center',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  chosen: { borderColor: c.outline, backgroundColor: c.card },
  uses: {
    borderRadius: 20,
    borderWidth: 2,
    borderColor: c.outline,
    backgroundColor: c.card,
    overflow: 'hidden',
  },
  use: { paddingVertical: 9, paddingHorizontal: 16 },
  ruled: { borderTopWidth: 1.5, borderColor: c.outline },
  phrase: { fontSize: 17, lineHeight: 24, fontWeight: '700' },
  form: { color: c.fresh, fontWeight: '800' },
  waits: { opacity: 0.38 },
  // The marked part can be an entire proverb, wider than the speech bubble on a phone.
  marked: web({ overflowWrap: 'anywhere' }),
  all: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    minHeight: 46,
  },
  allText: { fontSize: 16, lineHeight: 22, fontWeight: '700' },
  // No single word stands alone in the last line.
  prose: web({ textWrap: 'pretty' }),
  // Under the words of the bubble, not under the face.
  subtitle: { paddingTop: 8, paddingBottom: 4, paddingLeft: 82, paddingRight: 8 },
  source: { marginTop: 4, marginLeft: 66 },
  tables: { gap: 10 },
  together: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  chip: { paddingVertical: 8, paddingHorizontal: 14 },
  pair: { fontSize: 16, lineHeight: 22, fontWeight: '700' },
  careful: {
    flexDirection: 'row',
    gap: 12,
    padding: 16,
    borderRadius: 20,
    backgroundColor: c.goldSoft,
  },
  face: { width: 54, height: 54, borderRadius: 27, alignItems: 'center', overflow: 'hidden' },
});
