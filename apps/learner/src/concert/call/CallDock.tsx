import React, { useEffect, useState } from 'react';
import { Keyboard, Pressable, StyleSheet, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { motion, web } from '../../ui/motion';
import { c } from '../../ui/paint';
import { Text, TextInput } from '../../ui/Text';
import { takesAnswer, taskShown } from './call-steps';
import { Chip, onClick, polish, Rings, Round, Shade } from './call-parts';
import { hasKeys } from '../keys';
import { local, type Lang, type Task } from '../schema';
import type { useCall } from './useCall';

type Talk = ReturnType<typeof useCall>;

/** "What can I say?": first a hint, then a sample to listen to. */
function Help({ talk, task, lang }: { talk: Talk; task: Task; lang: Lang }) {
  const sample = 'sample' in task ? task.sample : '';
  return (
    <View style={[ui.help, motion.appear]}>
      <Ionicons name="bulb" size={20} color={c.goldText} style={{ marginTop: 1 }} />
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={ui.hint}>{local(task.hint, lang)}</Text>
        {talk.help > 1 ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={(lang === 'ru' ? 'Послушать: ' : 'Listen: ') + sample}
            onPress={onClick(() => talk.play(sample))}
            style={({ pressed }) => [ui.sample, pressed && { opacity: 0.6 }]}
          >
            <Text {...polish} style={ui.polish}>
              {sample}
            </Text>
            <Ionicons name="volume-high" size={21} color={c.soundText} />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const ROW = 44;
/** The whole pill shows the focus, so the field inside it does not. */
const plain = { outlineStyle: 'none' } as object;
/** Grows with the answer up to three rows. */
function Field({
  talk,
  lang,
  closed,
  narrow,
}: {
  talk: Talk;
  lang: Lang;
  closed: boolean;
  /** There are keys on both sides. */
  narrow: boolean;
}) {
  const { draft, voice } = talk;
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  const [height, setHeight] = useState(ROW);
  const [focused, setFocused] = useState(false);
  const ready = !!draft.trim() && !closed;
  const send = () => void talk.submit(draft);
  return (
    <View style={[ui.field, focused && ui.focused, closed && ui.waits]}>
      <TextInput
        {...polish}
        value={draft}
        onChangeText={talk.setDraft}
        // Opened by a tap it takes the keyboard. Open from the start it must not cover the call.
        autoFocus={voice.canListen || hasKeys}
        multiline
        numberOfLines={1}
        maxLength={2000}
        autoCorrect={false}
        autoCapitalize="none"
        submitBehavior="submit"
        onSubmitEditing={send}
        onFocus={({ target }) => {
          setFocused(true);
          // Browsers put the cursor in front of the words that wait for a correction.
          const field = target as unknown as Partial<HTMLTextAreaElement>;
          field.setSelectionRange?.(draft.length, draft.length);
        }}
        onBlur={() => setFocused(false)}
        onContentSizeChange={({ nativeEvent }) => setHeight(nativeEvent.contentSize.height)}
        accessibilityLabel={tr('Ответ на польском', 'Answer in Polish')}
        placeholder={
          narrow ? tr('По-польски', 'In Polish') : tr('Напиши по-польски', 'Type in Polish')
        }
        style={[ui.input, { height: draft ? Math.min(94, Math.max(ROW, height)) : ROW }, plain]}
      />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={tr('Отправить', 'Send')}
        disabled={!ready}
        onPress={onClick(send)}
        style={({ pressed }) => [ui.send, !ready && ui.idle, pressed && { opacity: 0.7 }]}
      >
        <Ionicons name="arrow-up" size={25} color={ready ? c.mainInk : c.muted} />
      </Pressable>
    </View>
  );
}

/**
 * What to do in this turn, and below it three keys: write, speak, a hint. Whoever writes gets a field
 * in their place, and only the other two stay. All of it goes before the goodbye.
 */
export function CallDock({
  talk,
  task,
  lang,
  name,
  short,
  flat,
  tight,
}: {
  talk: Talk;
  task: Task;
  lang: Lang;
  /** The one who is on the phone. */
  name: string;
  /** There is little room, so everything is smaller. */
  short: boolean;
  /** The keys are beside the character, and there is no room for their names. */
  flat: boolean;
  /** The keyboard of the phone is open, so both keys stand in one row with the field. */
  tight: boolean;
}) {
  const { call, voice, writes, help } = talk;
  // On a small screen the words need the room more than the microphone.
  const beside = writes && voice.canListen && !(tight && talk.draft);
  // The picture gets the room of the keyboard back.
  useEffect(() => {
    if (call.last) Keyboard.dismiss();
  }, [call.last]);
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  const closed = !takesAnswer(call);
  const invites = call.step === 'turn' && !writes && !voice.speaking;
  const [icon, say, open] = !voice.listening
    ? (['mic', tr('Сказать', 'Speak'), tr('Сказать ответ', 'Speak')] as const)
    : voice.hearing
      ? (['arrow-up', tr('Отправить', 'Send'), tr('Отправить сразу', 'Send now')] as const)
      : (['mic', tr('Слушаю…', 'Listening…'), tr('Выключить микрофон', 'Turn it off')] as const);
  const [next, show] = [
    [tr('Что сказать?', 'What to say?'), tr('Что сказать? Подсказка', 'What to say? A hint')],
    [tr('Пример', 'Sample'), tr('Показать пример', 'Show a sample')],
    [tr('Скрыть', 'Hide'), tr('Скрыть подсказку', 'Hide the hint')],
  ][help];
  const [large, usual] = tight ? [44, 44] : short ? [66, 48] : [82, 56];
  const named = (caption: string) => (flat || writes ? undefined : caption);
  const bulb = {
    icon: 'bulb',
    tone: help ? 'gold' : 'glass',
    disabled: closed,
    onPress: () => talk.setHelp((help + 1) % 3),
  } as const;
  const hints = <Round {...bulb} size={usual} label={show} caption={named(next)} />;
  const microphone = (
    <Round
      icon={icon}
      size={writes ? usual : large}
      label={open}
      caption={named(say)}
      tone={voice.listening ? 'live' : 'bright'}
      disabled={closed}
      onPress={talk.speak}
    >
      {voice.listening || invites ? (
        <Rings size={large} color={voice.listening ? c.live : c.bright} />
      ) : null}
    </Round>
  );
  return (
    <View style={[ui.dock, short && ui.low]}>
      {flat ? null : <Shade part="bottom" gone={call.last} />}
      <View aria-hidden={call.last} style={[ui.inner, call.last && ui.gone]}>
        {help ? <Help {...{ talk, task, lang }} /> : null}
        {tight && help ? null : (
          <View accessibilityLiveRegion="polite" style={[ui.task, (tight || flat) && ui.line]}>
            {call.step === 'thinking' ? (
              <Text style={[ui.prompt, short && ui.small, ui.status]}>
                {tr('Собеседник думает…', name + ' is thinking…')}
              </Text>
            ) : taskShown(call) ? (
              <>
                {task.context ? <Text style={ui.context}>{local(task.context, lang)}</Text> : null}
                <Text style={[ui.prompt, short && ui.small]}>{local(task.prompt, lang)}</Text>
              </>
            ) : null}
          </View>
        )}
        {writes ? (
          // The field has to stay the same one, or the keyboard would close as soon as it opens.
          <View style={ui.together}>
            {tight ? hints : null}
            <Field key={talk.field} {...{ talk, lang, closed }} narrow={tight && beside} />
            {beside ? microphone : null}
          </View>
        ) : (
          <View style={ui.controls}>
            <View style={ui.side}>
              <Round
                icon="keyboard"
                size={usual}
                label={tr('Написать ответ', 'Type the answer')}
                caption={named(tr('Написать', 'Type'))}
                disabled={closed}
                onPress={talk.type}
              />
            </View>
            {microphone}
            <View style={ui.side}>{hints}</View>
          </View>
        )}
        {writes && !tight ? <Chip {...bulb} label={next} name={show} /> : null}
      </View>
    </View>
  );
}

const ui = StyleSheet.create({
  dock: { paddingHorizontal: 16, paddingBottom: 18 },
  low: { paddingBottom: 12 },
  inner: {
    gap: 12,
    width: '100%',
    maxWidth: 528,
    alignSelf: 'center',
    ...web({ transition: 'opacity 320ms' }),
  },
  gone: { opacity: 0, pointerEvents: 'none' },
  help: {
    flexDirection: 'row',
    gap: 9,
    paddingVertical: 11,
    paddingHorizontal: 14,
    borderRadius: 18,
    backgroundColor: c.goldSoft,
  },
  hint: { fontSize: 15, lineHeight: 21, fontWeight: '600' },
  sample: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 30 },
  polish: { flex: 1, fontSize: 18, lineHeight: 25, fontWeight: '700' },
  // Two lines have their place even when there is only one, so nothing below ever moves.
  task: { minHeight: 48, justifyContent: 'center', gap: 4 },
  line: { minHeight: 22 },
  prompt: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '700',
    color: c.bright,
    textAlign: 'center',
    ...web({ textWrap: 'balance' }),
  },
  small: { fontSize: 16, lineHeight: 22 },
  status: { fontWeight: '600' },
  context: {
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '600',
    color: c.bright,
    textAlign: 'center',
    ...web({ textWrap: 'balance' }),
  },
  field: {
    flexGrow: 1,
    flexShrink: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
    padding: 4,
    paddingLeft: 16,
    borderWidth: 3,
    borderColor: c.card,
    borderRadius: 29,
    backgroundColor: c.card,
  },
  focused: { borderColor: c.sound },
  waits: { opacity: 0.45 },
  input: {
    flex: 1,
    paddingTop: 10,
    paddingBottom: 9,
    fontSize: 18,
    lineHeight: 25,
    fontWeight: '600',
  },
  send: {
    width: ROW,
    height: ROW,
    borderRadius: ROW / 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: c.main,
  },
  idle: { backgroundColor: c.soft },
  controls: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'center' },
  together: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  side: { flex: 1, alignItems: 'center' },
});
