import React from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Bubble } from '../ui/Bubble';
import { Key, Pill } from '../ui/Key';
import { after, motion } from '../ui/motion';
import { c } from '../ui/paint';
import { withBlanks } from './Blank';
import { s } from './design';
import type { Guest, Lang, Line, Task } from './schema';
import { nameOf } from './speaker';
import { Span, Text } from '../ui/Text';
import { useRoom, useWide } from '../ui/Theme';
import type { useVoice } from './voice';
import { slowLabel } from './voice-profiles';

/** Heights of a voice, from edge to edge. */
const bars = [12, 26, 38, 20, 32, 16];

type Props = {
  lang: Lang;
  sound: Line[];
  voice: ReturnType<typeof useVoice>;
  speak: (lines: Line[], slow?: boolean) => void;
  /** Replay at normal speed without the location or telephone effect. */
  onClean?: () => void;
  /** Opens the words. */
  onText?: () => void;
  note?: string;
};

/** Reuse the exact speaker's recording without opening the whole transcript. */
export function ListeningLine({
  task,
  sound,
  lang,
  speak,
  answered,
}: Pick<Props, 'sound' | 'lang' | 'speak'> & {
  task: Task & { answers: string[] };
  answered: boolean;
}) {
  const line = task.transcribe && sound[task.transcribe.line];
  const gap = typeof task.context === 'string' ? task.context : undefined;
  const [before, after] = gap?.split('___') ?? [];
  if (!line || (!gap && sound.length === 1)) return null;
  return (
    <View style={ui.focus}>
      {gap ? (
        <Text style={s.name} loose>
          {answered ? (
            <>
              {before}
              <Span style={ui.missing}>{task.answers[0]}</Span>
              {after}
            </>
          ) : (
            withBlanks(gap, (part) => part)
          )}
        </Text>
      ) : null}
      {sound.length > 1 ? (
        <Pill
          label={(lang === 'ru' ? 'Повторить реплику' : 'Replay line') + ' · ' + nameOf(line[0])}
          icon="repeat"
          color={c.soundText}
          onPress={() => speak([line])}
          style={ui.text}
        />
      ) : null}
    </View>
  );
}

/** The key that starts and stops it. */
function Play({ lang, sound, voice, speak, low }: Props & { low?: boolean }) {
  const [on, off] = lang === 'ru' ? ['Стоп', 'Слушать'] : ['Stop', 'Play'];
  return (
    <Key
      tone="sound"
      lip={low ? 5 : 6}
      round={low ? 21 : 26}
      accessibilityLabel={voice.speaking ? on : off}
      onPress={() => (voice.speaking ? voice.stop() : speak(sound))}
      style={low ? ui.lowPlay : ui.play}
    >
      <Ionicons
        accessible={false}
        name={voice.speaking ? 'stop' : 'volume-high'}
        size={low ? 30 : 38}
        color={c.soundInk}
      />
    </Key>
  );
}

const Slow = ({ lang, sound, speak }: Props) => (
  <Key
    tone="sound"
    lip={4}
    round={18}
    accessibilityLabel={lang === 'ru' ? 'Медленно' : 'Slow'}
    onPress={() => speak(sound, true)}
    style={ui.slow}
  >
    <Text style={ui.rate}>{slowLabel(lang)}</Text>
  </Key>
);

/** `short`: beside the name of the speaker a phone has room for one word. */
const Words = ({
  lang,
  onText,
  note,
  middle,
  short,
}: Props & { middle?: boolean; short?: boolean }) =>
  onText ? (
    <Pill
      icon="document-text-outline"
      label={
        short
          ? lang === 'ru'
            ? 'Текст'
            : 'Text'
          : (lang === 'ru' ? 'Показать текст' : 'Show text') + (note ? ' · ' + note : '')
      }
      onPress={onText}
      style={[ui.text, middle && ui.middle]}
    />
  ) : null;

/** The voice as it goes up and down. */
function Wave({ on, times = 1, low }: { on: boolean; times?: number; low?: boolean }) {
  return (
    <View style={[ui.voice, low && ui.lowVoice]} aria-hidden>
      {Array.from({ length: times }, () => bars)
        .flat()
        .map((height, i) => (
          <View
            key={i}
            style={[
              ui.bar,
              { height: low ? height * 0.6 : height },
              on ? [motion.wave, after(i % 7, 70)] : ui.quiet,
            ]}
          />
        ))}
    </View>
  );
}

/** A visitor has their own voice. Show the live microphone beside the regular presenter. */
export function GuestSignal({
  name,
  lang,
  on,
  reduced,
}: {
  name: Guest;
  lang: Lang;
  on: boolean;
  reduced?: boolean;
}) {
  const wide = useWide();
  const short = useRoom() !== 'full' && !wide;
  return (
    <View style={ui.guest}>
      <View style={[ui.badge, wide && ui.roomyBadge, short && ui.shortBadge, on && ui.live]}>
        <View style={[ui.mic, short && ui.shortMic, on && ui.openMic]}>
          <Ionicons
            accessible={false}
            name={name === 'marek' ? 'mic' : 'call'}
            size={short ? 17 : 24}
            color={on ? c.soundInk : c.soundText}
          />
        </View>
        <View style={ui.identity}>
          <Text style={ui.label}>{lang === 'ru' ? 'Гость эфира' : 'Guest'}</Text>
          <Text numberOfLines={1} style={[ui.name, short && ui.shortName]}>
            {nameOf(name)}
          </Text>
        </View>
        {!short ? <Wave on={on && !reduced} times={2} low /> : null}
      </View>
    </View>
  );
}

const Clean = ({ lang, onClean, bare }: Pick<Props, 'lang' | 'onClean'> & { bare?: boolean }) =>
  onClean ? (
    <Pill
      label={lang === 'ru' ? 'Без фона' : 'Voices only'}
      icon="headset-outline"
      color={c.soundText}
      onPress={onClean}
      bare={bare}
      style={ui.clean}
    />
  ) : null;

/** A voice instead of a text: a big key to hear it, a smaller one to hear it slowly. */
export function Recording(props: Props) {
  const { sound, voice } = props;
  const full = useRoom() === 'full';
  return (
    <Bubble tail="left" style={motion.appear}>
      {full ? <Text style={s.tag}>{nameOf(voice.activeActor ?? sound[0][0])}</Text> : null}
      <View style={ui.keys}>
        <Play {...props} />
        <Wave on={voice.speaking} />
        <Slow {...props} />
      </View>
      {props.onClean ? (
        <View style={ui.replays}>
          <Clean {...props} bare={!!props.onText} />
          <Words {...props} short />
        </View>
      ) : (
        <Words {...props} />
      )}
    </Bubble>
  );
}

/** A talk is heard while one looks at those who talk, so its keys lie under the stage. */
export function OnAir(props: Props) {
  const { lang, voice } = props;
  const wide = useWide();
  const narrow = useWindowDimensions().width < 380;
  const now = voice.activeActor;
  return (
    <View style={[ui.air, wide ? ui.wideAir : props.onClean && ui.compactAir, motion.appear]}>
      <Play {...props} low />
      <View style={ui.who}>
        <Text numberOfLines={1} style={s.tag}>
          {now ? nameOf(now) : lang === 'ru' ? 'В эфире' : 'On air'}
        </Text>
        <Wave on={voice.speaking} times={wide ? 4 : 3} low />
      </View>
      {narrow && props.onText ? null : (
        <Clean {...props} bare={narrow || (!wide && !!props.onText)} />
      )}
      <Words {...props} middle short={!wide} />
      <Slow {...props} />
    </View>
  );
}

const ui = StyleSheet.create({
  guest: {
    flex: 1,
    maxWidth: 216,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
  },
  badge: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
    paddingVertical: 11,
    gap: 5,
    maxWidth: '100%',
    maxHeight: '96%',
    backgroundColor: c.card,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: c.edge,
    borderBottomWidth: 5,
  },
  roomyBadge: { paddingHorizontal: 24, paddingVertical: 20, gap: 10 },
  shortBadge: { flexDirection: 'row', paddingHorizontal: 8, paddingVertical: 8, borderRadius: 16 },
  live: { borderColor: c.sound },
  mic: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: c.soundSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shortMic: { width: 30, height: 30, borderRadius: 15 },
  openMic: { backgroundColor: c.sound },
  identity: { alignItems: 'center', flexShrink: 1 },
  label: { fontSize: 12, lineHeight: 16, fontWeight: '700', color: c.muted },
  name: { fontSize: 19, lineHeight: 24, fontWeight: '800', color: c.ink },
  shortName: { fontSize: 16, lineHeight: 20 },
  clean: { paddingHorizontal: 5, backgroundColor: c.soundSoft, minHeight: 40 },
  replays: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  compactAir: { gap: 7 },
  focus: { gap: 5 },
  missing: { color: c.rightInk, fontWeight: '800' },
  keys: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  play: { width: 74, height: 68, alignItems: 'center', justifyContent: 'center' },
  lowPlay: { width: 62, height: 52, alignItems: 'center', justifyContent: 'center' },
  slow: { width: 56, height: 46, alignItems: 'center', justifyContent: 'center' },
  rate: { fontSize: 15, lineHeight: 20, fontWeight: '800', color: c.soundInk },
  // On a small phone the keys need the room.
  voice: {
    height: 40,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    flexShrink: 1,
    overflow: 'hidden',
  },
  lowVoice: { height: 24 },
  bar: { width: 5, borderRadius: 3, backgroundColor: c.sound },
  quiet: { opacity: 0.35, transform: [{ scaleY: 0.4 }] },
  text: { alignSelf: 'flex-start', paddingHorizontal: 0, minHeight: 36 },
  middle: { alignSelf: 'center' },
  air: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginHorizontal: 16,
    marginBottom: 14,
  },
  wideAir: { marginHorizontal: 0, marginBottom: 18 },
  who: { flex: 1, gap: 1 },
});
