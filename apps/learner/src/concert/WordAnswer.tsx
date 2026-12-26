import React, { useRef, useState } from 'react';
import {
  Keyboard,
  Pressable,
  StyleSheet,
  useWindowDimensions,
  View,
  type TextInput,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Key, Pill, type Glyph } from '../ui/Key';
import { motion, web } from '../ui/motion';
import { c } from '../ui/paint';
import { Span, Text } from '../ui/Text';
import { useFlat, useRoom } from '../ui/Theme';
import { WordBank } from './Choices';
import { s } from './design';
import { THINKING } from './ear';
import type { Input, Mode } from './engine';
import { Field } from './Field';
import { focus, hasKeys, useKeys } from './keys';
import type { Lang } from './schema';
import { letterBoard, phraseBoard, undoLetter } from './spelling';
import { load, save } from './store';
import { tileRows } from './tile-rows';
import type { useVoice } from './voice';

const preference = 'bubrolinguo:dictionary:answerMode';

export function savedWordMode() {
  try {
    return load(preference);
  } catch {
    return null;
  }
}

/** All input methods share one draft. Unmatched speech stays in the field for editing. */
export function WordAnswer({
  lang,
  answer,
  spares,
  mode: methodOfAnswer,
  say,
  input,
  voice,
  hearing,
  heard,
  ready,
  onInput,
  onListen,
  onSubmit,
}: {
  lang: Lang;
  answer: string;
  spares?: string[];
  mode: Mode;
  say: (word: string) => void;
  input: Input;
  voice: ReturnType<typeof useVoice>;
  hearing: string;
  heard: boolean;
  ready: boolean;
  onInput: (changes: Partial<Input>) => void;
  onListen: () => void;
  onSubmit: () => void;
}) {
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  const field = useRef<TextInput>(null);
  const [keyboardMic, setKeyboardMic] = useState(false);
  const { listening, canListen } = voice;
  const phrase = answer.includes(' ');
  const mode = listening || keyboardMic ? 'keys' : methodOfAnswer;
  const board = mode === 'words' ? phraseBoard(answer, input, spares) : undefined;
  const compact = useRoom() !== 'full';
  const flat = useFlat();
  const width = useWindowDimensions().width * (flat ? 0.57 : 1);

  function write(text = input.text) {
    voice.stop();
    onInput({ mode: 'keys', text });
    if (mode !== 'keys') requestAnimationFrame(() => field.current?.focus());
    else field.current?.focus();
  }
  function open() {
    if (listening) return;
    // The keyboard of a phone would cover the microphone before the learner has chosen.
    if (hasKeys) return write();
    if (mode !== 'keys') onInput({ mode: 'keys' });
  }
  function speak() {
    if (!canListen) {
      setKeyboardMic(true);
      return write();
    }
    Keyboard.dismiss();
    setKeyboardMic(false);
    onListen();
  }
  function build(mode: 'letters' | 'words') {
    voice.stop();
    Keyboard.dismiss();
    setKeyboardMic(false);
    onInput({ mode });
  }
  function method(id: typeof mode, icons: Glyph[], label: string, onPress: () => void) {
    const active = mode === id;
    const color = active ? c.soundText : c.muted;
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        {...({ 'aria-pressed': active } as object)}
        onPress={() => {
          // Only a tap on a method changes the default. Dictation and keyboard shortcuts do not.
          try {
            save(preference, id);
          } catch {
            // The learner can still switch methods when device storage is unavailable.
          }
          onPress();
        }}
        style={({ pressed }) => [ui.mode, motion.key, active && ui.active, pressed && ui.pressed]}
      >
        {width < (phrase ? 560 : 420)
          ? null
          : icons.map((name) => (
              <Ionicons key={name} accessible={false} name={name} size={19} color={color} />
            ))}
        <Text style={[ui.name, { color }]}>
          {phrase && width < 400 && id === 'letters' ? tr('Буквы', 'Letters') : label}
        </Text>
      </Pressable>
    );
  }
  return (
    <View style={compact ? ui.tight : ui.panel}>
      <View style={ui.methods}>
        {phrase ? method('words', ['layers'], tr('Из слов', 'Words'), () => build('words')) : null}
        {method('keys', ['pencil', 'mic'], tr('Вписать или сказать', 'Type or speak'), open)}
        {method('letters', ['apps'], tr('По буквам', 'Letters'), () => build('letters'))}
      </View>
      {board ? (
        <WordBank
          words={board.words}
          offered={board.offered}
          picks={board.picks}
          onPicks={(picks) => onInput(board.change(picks))}
          onType={(key) => write(board.type(key))}
          lang={lang}
          say={say}
          bank={tileRows(board.offered, [answer], Math.min(width - 32, 744), compact, 1)}
          placeholder={tr('Собери фразу по-польски', 'Build the phrase in Polish')}
          disabled={false}
        />
      ) : mode === 'letters' ? (
        <Letters
          answer={answer}
          text={input.text}
          lang={lang}
          ready={ready}
          onText={(text) => onInput({ text })}
        />
      ) : (
        <Field
          inputRef={field}
          lang={lang}
          text={
            listening
              ? hearing === THINKING
                ? tr('Разбираю…', 'One moment…')
                : hearing
              : input.text
          }
          long={width < 560 && answer.length > 20}
          heard={heard && !listening}
          listening={listening}
          countdown={voice.countdown}
          disabled={false}
          onText={(text) => {
            setKeyboardMic(false);
            onInput({ text, mode: 'keys' });
          }}
          onSubmit={onSubmit}
          onListen={input.partial && !listening ? undefined : speak}
          loud
        />
      )}
      {keyboardMic ? (
        <Text style={s.small} accessibilityLiveRegion="polite">
          {tr(
            'Используй диктовку на польской клавиатуре.',
            'Use dictation on your Polish keyboard.'
          )}
        </Text>
      ) : null}
    </View>
  );
}

/** A phrase is built one word at a time, so even long expressions fit on a phone. */
function Letters({
  answer,
  text,
  lang,
  ready,
  onText,
}: {
  answer: string;
  text: string;
  lang: Lang;
  ready: boolean;
  onText: (text: string) => void;
}) {
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  const { prefix, rest, keys, add } = letterBoard(answer, text, ready);
  const compact = useRoom() !== 'full';
  const undo = () => onText(undoLetter(text));
  useKeys((key) => {
    if (focus() === 'text') return;
    if (key === 'Backspace') undo();
    else if (/^[\p{L}\p{N}]$/u.test(key)) onText(add(key.toLocaleLowerCase('pl')));
    else return;
    return true;
  });
  return (
    <View style={compact ? ui.tight : ui.panel}>
      <View style={[ui.line, compact && ui.lowLine]}>
        <Text
          loose
          accessibilityLabel={prefix || tr('Ответ на польском', 'Answer in Polish')}
          accessibilityLiveRegion="polite"
          style={[ui.answer, (compact || answer.length > 14) && ui.longAnswer]}
        >
          {prefix}
          <Span style={[ui.rest, (compact || answer.length > 14) && ui.longRest]}>{rest}</Span>
        </Text>
        <Pill
          bare
          icon="backspace-outline"
          label={tr('Удалить букву', 'Delete letter')}
          disabled={!text}
          onPress={undo}
        />
        <Pill
          bare
          icon="close-circle-outline"
          label={tr('Очистить ответ', 'Clear answer')}
          disabled={!text}
          onPress={() => onText('')}
        />
      </View>
      <View style={[ui.bank, compact && ui.smallBank]}>
        {keys.map(({ letter, left }) => (
          <Key
            key={letter}
            tone={left ? 'plain' : 'off'}
            round={13}
            lip={3}
            style={[ui.tile, compact && ui.smallTile]}
            accessibilityLabel={tr('Добавить ', 'Add ') + letter}
            accessibilityHint={left > 1 ? tr('Осталось ' + left, left + ' left') : undefined}
            disabled={!left}
            onPress={() => onText(add(letter))}
          >
            {left ? <Text style={ui.glyph}>{letter}</Text> : null}
            {left > 1 ? <Text style={ui.count}>{left}</Text> : null}
          </Key>
        ))}
      </View>
    </View>
  );
}

const ui = StyleSheet.create({
  panel: { gap: 14 },
  tight: { gap: 8 },
  methods: { flexDirection: 'row', gap: 3, padding: 4, borderRadius: 16, backgroundColor: c.soft },
  mode: {
    // The longest name gets the most room.
    flexGrow: 1,
    flexShrink: 1,
    paddingHorizontal: 4,
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    borderRadius: 12,
  },
  active: { backgroundColor: c.card, boxShadow: '0 2px 3px rgba(16,32,24,0.12)' },
  pressed: { backgroundColor: c.soundSoft },
  name: { fontWeight: '700', fontSize: 15, lineHeight: 20, flexShrink: 1 },
  line: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingLeft: 16,
    paddingRight: 4,
    minHeight: 64,
    gap: 2,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: c.edge,
    backgroundColor: c.card,
  },
  lowLine: { minHeight: 52, paddingVertical: 2, paddingLeft: 12 },
  answer: {
    flex: 1,
    minWidth: 0,
    fontSize: 22,
    lineHeight: 30,
    fontWeight: '700',
    ...web({ overflowWrap: 'anywhere' }),
  },
  longAnswer: { fontSize: 19, lineHeight: 25 },
  rest: { letterSpacing: 3, color: c.muted },
  longRest: { letterSpacing: 1.5 },
  bank: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8 },
  smallBank: { gap: 4 },
  tile: { width: 48, minHeight: 46, justifyContent: 'center', alignItems: 'center' },
  smallTile: { width: 44, minHeight: 44 },
  glyph: { fontSize: 23, lineHeight: 30, fontWeight: '700' },
  count: {
    position: 'absolute',
    top: 0,
    right: 4,
    color: c.soundText,
    fontSize: 12,
    fontWeight: '800',
  },
});
