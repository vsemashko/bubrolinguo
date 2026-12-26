import React, { Fragment } from 'react';
import { Platform, Pressable, StyleSheet } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Pill } from '../ui/Key';
import { c } from '../ui/paint';
import { Mixed, Span, Text } from '../ui/Text';
import { solved } from './aloud';
import { keyText } from './answer-text';
import { s } from './design';
import { said, type Input, type Verdict as Result } from './engine';
import { Flaw } from './Flaw';
import { Outcome, Why, type Mood } from './Foot';
import type { marks } from './marks';
import { praise } from './praise';
import { local, type Actor, type Lang, type Task } from './schema';
import { wordToSpell } from './spelling';

/** What came of the answer: praise, or the right answer with the mistake marked, and the reason. */
export function Verdict({
  task: t,
  lang,
  result: r,
  mood,
  input,
  marked,
  actor,
  place,
  run,
  why,
  onWhy,
  play,
  speaking,
  onProtest,
}: {
  task: Task;
  lang: Lang;
  result: Result;
  mood: Mood;
  input: Input;
  /** The nearest right sentence, with the words that were missed. */
  marked?: ReturnType<typeof marks>;
  actor: Actor;
  /** How many answers there have been, for a new word of praise each time. */
  place: number;
  /** Right answers in a row. */
  run: number;
  /** The explanation is open. */
  why: boolean;
  onWhy: () => void;
  /** Reads a Polish sentence aloud. Nothing where there is no voice. */
  play?: (text: string) => void;
  speaking: boolean;
  /** "My answer is right too." Nothing where there is nothing to argue about. */
  onProtest?: () => void;
}) {
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  const right = mood === 'right';
  const retry = mood === 'wrong';
  const words = marked?.key.map(({ text }) => text).join(' ') ?? '';
  // When most of it is missing, marks would only make the sentence hard to read.
  const few = marked && marked.key.filter(({ missed }) => missed).length * 2 <= marked.key.length;
  const model = retry ? (wordToSpell(t) ? words : solved(t, words)) : undefined;
  const explained = why || (retry && !r.feedback);
  const picks = !('options' in t) && t.kind !== 'pairs';
  const notes = {
    marks: tr('С польскими буквами:', 'With Polish letters:'),
    typo: tr('Только описка:', 'Just a typo:'),
    form: tr('Правильная форма:', 'The right form:'),
  };
  return (
    <Outcome
      mood={mood}
      title={
        retry
          ? tr('Правильный ответ:', 'Correct answer:')
          : right
            ? praise(actor, place, run)
            : tr('Например, так:', 'For example:')
      }
      paper={right ? (run % 5 === 0 ? 34 : 9) : 0}
      aside={
        <>
          {explained ? null : <Why label={tr('Почему?', 'Why?')} onPress={onWhy} />}
          <Flaw
            task={t.id}
            answer={picks ? said(t, input) : input.picks.map((i) => i + 1).join(' ')}
            verdict={r.verdict}
            lang={lang}
          />
        </>
      }
    >
      {right && r.note ? <Text style={s.small}>{notes[r.note]}</Text> : null}
      {!right || r.answer ? (
        <Text selectable style={ui.key}>
          {model && play ? (
            <>
              <Ionicons
                accessibilityRole="button"
                accessibilityLabel={tr('Послушать', 'Listen')}
                name={speaking ? 'volume-high' : 'volume-medium'}
                size={24}
                color={c.soundText}
                onPress={() => play(model)}
              />{' '}
            </>
          ) : null}
          {few && !r.answer
            ? marked.key.map(({ text, missed }, i) => (
                <Fragment key={i}>
                  {i ? ' ' : ''}
                  <Span style={missed && ui.missed}>{text}</Span>
                </Fragment>
              ))
            : (r.answer ?? (words || keyText(t, lang)))}
        </Text>
      ) : null}
      {r.reply ? (
        <Pressable accessibilityRole="button" onPress={() => play?.(r.reply!)} style={s.row}>
          <Ionicons name="volume-medium" size={21} color={c.soundText} />
          <Text style={[s.name, { flex: 1 }]}>{r.reply}</Text>
        </Pressable>
      ) : null}
      {r.feedback ? (
        <Mixed selectable style={ui.why}>
          {r.feedback}
        </Mixed>
      ) : null}
      {explained ? (
        <Mixed selectable style={ui.why}>
          {local(t.why, lang)}
        </Mixed>
      ) : null}
      {onProtest ? (
        <Pill
          icon="hand-right-outline"
          label={tr('Мой ответ тоже верный', 'My answer is also correct')}
          color={c.ink}
          onPress={onProtest}
          style={{ alignSelf: 'flex-start', paddingHorizontal: 0 }}
        />
      ) : null}
    </Outcome>
  );
}

const ui = StyleSheet.create({
  key: { fontSize: 19, lineHeight: 26, fontWeight: '800', marginBottom: 2 },
  // Quieter than the answer above it.
  why: { fontSize: 16, lineHeight: 23, fontWeight: '500', marginTop: 3 },
  missed: {
    color: c.wrongInk,
    fontWeight: '800',
    textDecorationLine: 'underline',
    ...(Platform.select({
      web: { textUnderlineOffset: 5, textDecorationThickness: 2 },
    }) as object),
  },
});
