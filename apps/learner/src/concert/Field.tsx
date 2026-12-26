import React from 'react';
import { Platform, StyleSheet, View, type TextInput as NativeInput } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Key } from '../ui/Key';
import { motion, web } from '../ui/motion';
import { c } from '../ui/paint';
import { Text, TextInput } from '../ui/Text';
import { useRoom } from '../ui/Theme';
import { s } from './design';
import { THINKING } from './ear';
import { hasKeys } from './keys';
import type { Lang } from './schema';

const tr = (lang: Lang) => (ru: string, en: string) => (lang === 'ru' ? ru : en);

/** Only the bar moves. Speech detection owns the timeout, including with reduced motion. */
function ListeningPause({ lang, ms }: { lang: Lang; ms: number }) {
  return (
    <View style={ui.pause}>
      <Text style={ui.keepGoing} accessibilityLiveRegion="polite">
        {tr(lang)('Продолжай, я слушаю…', 'Go on, I’m listening…')}
      </Text>
      <View style={ui.track} aria-hidden>
        <View key={ms} style={[ui.time, motion.burn, web({ animationDuration: ms + 'ms' })]} />
      </View>
    </View>
  );
}

/** The big key of an exercise for speaking. */
export function Microphone({
  lang,
  listening,
  hearing,
  countdown = 0,
  onPress,
}: {
  lang: Lang;
  listening: boolean;
  /** What has been understood so far. */
  hearing: string;
  countdown?: number;
  onPress: () => void;
}) {
  const t = tr(lang);
  const small = useRoom() === 'tight';
  return (
    <View style={[ui.speak, small && ui.lowSpeak]}>
      <View>
        {listening ? <View style={[ui.ring, motion.ring]} /> : null}
        <Key
          tone="sound"
          lip={6}
          round={52}
          accessibilityLabel={
            listening ? t('Остановить', 'Stop listening') : t('Говорить', 'Speak')
          }
          onPress={onPress}
          style={[ui.bigMic, small && ui.lowMic]}
        >
          <Ionicons
            accessible={false}
            name={listening ? 'stop' : 'mic'}
            size={small ? 30 : 46}
            color={c.soundInk}
          />
        </Key>
      </View>
      {countdown && !hearing ? null : (
        <Text style={hearing ? ui.hearing : s.small}>
          {hearing === THINKING
            ? t('Разбираю…', 'One moment…')
            : hearing ||
              (listening ? t('Слушаю…', 'Listening…') : t('Нажми и говори', 'Tap and speak'))}
        </Text>
      )}
      {countdown ? <ListeningPause lang={lang} ms={countdown} /> : null}
    </View>
  );
}

/** A field for an answer in Polish. The small key takes it by ear. */
export function Field({
  lang,
  text,
  long,
  mark,
  heard,
  listening,
  countdown,
  disabled,
  onText,
  onSubmit,
  onListen,
  loud,
  inputRef,
}: {
  lang: Lang;
  text: string;
  /** A whole sentence is expected. */
  long: boolean;
  /** Once the answer is in. */
  mark?: 'right' | 'wrong' | 'calm';
  /** The text is what the browser has heard. */
  heard: boolean;
  listening: boolean;
  countdown?: number;
  disabled: boolean;
  onText: (text: string) => void;
  onSubmit: () => void;
  /** Nothing where the browser has no microphone. */
  onListen?: () => void;
  /** Speaking is what the exercise is for. */
  loud: boolean;
  inputRef?: React.Ref<NativeInput>;
}) {
  const t = tr(lang);
  const room = useRoom();
  const lines = { right: c.rightLine, wrong: c.wrongLine, calm: c.outline };
  // A checked proverb must be readable in full, even on a phone without a cursor.
  if (mark && !long && text.length > 20)
    return (
      <Text selectable loose style={[ui.input, { borderColor: lines[mark] }]}>
        {text}
      </Text>
    );
  return (
    <View style={{ gap: 9 }}>
      <View>
        <TextInput
          ref={inputRef}
          value={text}
          autoFocus={hasKeys && !mark && !listening}
          editable={!disabled && !mark && !listening}
          autoCorrect={false}
          autoCapitalize="none"
          maxLength={2000}
          accessibilityLabel={t('Ответ на польском', 'Answer in Polish')}
          placeholder={
            listening
              ? t('Слушаю…', 'Listening…')
              : onListen
                ? t('Напиши или скажи', 'Type or say it')
                : t('Напиши по-польски', 'Type in Polish')
          }
          style={[
            ui.input,
            long && ui.area,
            long && room !== 'full' && ui.lowArea,
            !!onListen && !mark && { paddingRight: 76 },
            mark && { borderColor: lines[mark] },
          ]}
          multiline={long}
          onChangeText={onText}
          onSubmitEditing={Platform.OS === 'web' ? undefined : onSubmit}
        />
        {onListen && !mark ? (
          <Key
            tone={loud || listening ? 'sound' : 'plain'}
            accessibilityLabel={
              listening
                ? t('Остановить', 'Stop listening')
                : t('Сказать вместо набора', 'Speak instead of typing')
            }
            disabled={disabled}
            onPress={onListen}
            style={ui.mic}
          >
            <Ionicons
              name={listening ? 'stop' : 'mic'}
              size={25}
              color={loud || listening ? c.soundInk : c.soundText}
            />
          </Key>
        ) : null}
      </View>
      {countdown ? <ListeningPause lang={lang} ms={countdown} /> : null}
      {heard && !mark ? (
        <Text style={s.small} accessibilityLiveRegion="polite">
          {t(
            'Проверь текст. Можно исправить его или сказать заново.',
            'Check the transcript. Edit it or say it again.'
          )}
        </Text>
      ) : null}
    </View>
  );
}

const ui = StyleSheet.create({
  pause: { alignSelf: 'center', alignItems: 'center', gap: 5 },
  keepGoing: { ...s.small, color: c.soundText },
  track: { height: 4, width: 168, borderRadius: 2, overflow: 'hidden', backgroundColor: c.soft },
  time: { flex: 1, backgroundColor: c.sound, borderRadius: 2 },
  input: {
    minHeight: 64,
    borderWidth: 2,
    borderColor: c.edge,
    borderRadius: 16,
    padding: 16,
    fontSize: 19,
    lineHeight: 26,
    fontWeight: '600',
    backgroundColor: c.card,
  },
  area: { minHeight: 122, textAlignVertical: 'top' },
  lowArea: { minHeight: 86 },
  mic: {
    position: 'absolute',
    right: 9,
    bottom: 5,
    width: 50,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  speak: { alignItems: 'center', gap: 10, paddingVertical: 10 },
  // A phone that lies on its side.
  lowSpeak: { gap: 2, paddingVertical: 0 },
  hearing: { fontSize: 19, lineHeight: 26, fontWeight: '700', textAlign: 'center' },
  bigMic: { width: 104, height: 98, alignItems: 'center', justifyContent: 'center' },
  lowMic: { width: 72, height: 62 },
  ring: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 52,
    backgroundColor: c.sound,
  },
});
