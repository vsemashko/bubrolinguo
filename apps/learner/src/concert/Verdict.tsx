import React, { Fragment } from 'react';
import { Platform, Pressable, StyleSheet, View } from 'react-native';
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
  onEdit,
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
  /** Reopen the learner's own wording before moving on. */
  onEdit?: () => void;
}) {
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  const right = mood === 'right';
  const retry = mood === 'wrong';
  const open = 'sample' in t;
  const point =
    r.focus &&
    {
      meaning: tr('Смысл', 'Meaning'),
      grammar: tr('Грамматика', 'Grammar'),
      naturalness: tr('Как звучит фраза', 'Natural phrasing'),
      register: tr('Тон обращения', 'Tone'),
    }[r.focus];
  const words = marked?.key.map(({ text }) => text).join(' ') ?? '';
  // When most of it is missing, marks would only make the sentence hard to read.
  const few = marked && marked.key.filter(({ missed }) => missed).length * 2 <= marked.key.length;
  const model =
    open && why ? t.sample : retry ? (wordToSpell(t) ? words : solved(t, words)) : undefined;
  const explained = !!t.transcribe || why || (!open && retry && !r.feedback);
  const picks = !('options' in t) && t.kind !== 'pairs';
  const notes = {
    marks: tr('С польскими буквами:', 'With Polish letters:'),
    typo: tr('Только описка:', 'Just a typo:'),
    form: tr('Правильная форма:', 'The right form:'),
  };
  return (
    <Outcome
      key={open && why ? 'example' : 'feedback'}
      mood={mood}
      title={
        open
          ? retry
            ? tr('Уточни ответ', 'One more detail')
            : right
              ? praise(actor, place, run)
              : tr('Самопроверка', 'Self-check')
          : retry
            ? tr('Правильный ответ:', 'Correct answer:')
            : right
              ? praise(actor, place, run)
              : tr('Например, так:', 'For example:')
      }
      paper={right && !why ? (run % 5 === 0 ? 34 : 9) : 0}
      aside={
        <>
          {explained || open ? null : <Why label={tr('Почему?', 'Why?')} onPress={onWhy} />}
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
      {open && why ? <Text style={s.tag}>{tr('Один из вариантов', 'One possibility')}</Text> : null}
      {(!open && !right) || r.answer || (open && why) ? (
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
        <Pressable
          accessibilityRole="button"
          disabled={!play}
          onPress={() => play?.(r.reply!)}
          style={s.row}
        >
          {play ? <Ionicons name="volume-medium" size={21} color={c.soundText} /> : null}
          <Text style={[s.name, { flex: 1 }]}>{r.reply}</Text>
        </Pressable>
      ) : null}
      {point ? <Text style={s.tag}>{point}</Text> : null}
      {r.feedback ? (
        <Mixed selectable style={ui.why}>
          {r.feedback}
        </Mixed>
      ) : null}
      {open && !right && !r.focus && !why ? (
        <Mixed selectable style={ui.why}>
          {local(t.hint, lang)}
        </Mixed>
      ) : null}
      {open && (!why || onEdit) ? (
        <View style={ui.actions}>
          {onEdit ? (
            <Pill
              icon="pencil"
              label={tr('Доработать', 'Edit draft')}
              onPress={onEdit}
              color={c.ink}
              style={ui.action}
            />
          ) : null}
          {!why ? (
            <Pill
              icon="book-outline"
              label={tr('Показать пример', 'Show example')}
              onPress={onWhy}
              color={c.ink}
              style={ui.action}
            />
          ) : null}
        </View>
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
  actions: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 18 },
  action: { paddingHorizontal: 0 },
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
