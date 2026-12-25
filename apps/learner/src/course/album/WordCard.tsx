import React, { useEffect, useRef } from 'react';
import {
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import { Close, s } from '../../concert/design';
import { useKeys } from '../../concert/keys';
import type { Lang } from '../../concert/schema';
import { useVoice } from '../../concert/voice';
import { MainKey } from '../../ui/Key';
import { motion } from '../../ui/motion';
import { c } from '../../ui/paint';
import { Text } from '../../ui/Text';
import { useWide } from '../../ui/Theme';
import { useWayBack } from '../../ui/useWayBack';
import { prose } from './collection';
import type { Topic } from '../course';
import { isIdle } from '../onstage';
import { noRing, READER, WordHead } from './WordParts';
import { WordPicture } from './WordPicture';

const ignore = () => undefined;

/** A page of the dictionary in short. It lies over a lesson and goes away with one key. */
export function WordCard({
  name,
  topics,
  clips,
  lang,
  onClose,
}: {
  /** The basic form. `wordFinder` knows it for every other form. */
  name: string;
  topics: Topic[];
  clips: Record<string, string>;
  lang: Lang;
  onClose: () => void;
}) {
  const wide = useWide();
  const { height } = useWindowDimensions();
  const voice = useVoice(ignore, clips);
  const words = topics.flatMap((t) => t.units).flatMap((u) => u.vocabulary ?? []);
  const word = words.find((w) => w.pl === name)!;
  const plain = topics.map((t) => t.pages?.[name]?.plain).find(Boolean);
  const forms = Object.assign({}, ...topics.map((t) => t.forms));
  const card = useRef<View>(null);
  // A screen reader begins with the card, and Enter does not press the first key on it.
  useEffect(() => card.current?.focus(), []);
  useWayBack(() => onClose());
  // It lies above the exercise, so it is asked first.
  useKeys((key) => {
    if (key === 'Escape' || (key === 'Enter' && isIdle(card))) onClose();
    // Letters, numbers and Backspace would answer the exercise behind the card.
    else if ([' ', 'Enter'].includes(key) || (key.length > 1 && key !== 'Backspace')) return;
    return true;
  }, true);
  return (
    <Modal transparent visible onRequestClose={Platform.OS === 'web' ? undefined : onClose}>
      <View style={[ui.over, wide && ui.middle]}>
        <Pressable
          aria-hidden
          tabIndex={-1}
          onPress={onClose}
          style={[StyleSheet.absoluteFill, ui.shade, motion.fadeIn]}
        />
        <View
          ref={card}
          tabIndex={-1}
          style={[
            ui.card,
            noRing,
            { maxHeight: height * 0.94 + (wide ? 0 : BELOW) },
            wide ? ui.floating : ui.sheet,
            wide ? motion.appear : motion.rise,
          ]}
        >
          <ScrollView style={ui.scroll}>
            {/* On a low screen the picture gives way, so that the meaning is seen at once. */}
            <View style={[ui.picture, { maxHeight: Math.max(150, height - 400) }]}>
              <WordPicture name={name} live style={ui.whole} />
            </View>
            <View style={ui.texts}>
              <WordHead
                {...{ word, forms, lang }}
                speaking={voice.speaking ? voice.activeLine?.[1] : undefined}
                say={(text, slow) => voice.speak([[READER, text]], slow)}
              />
              {plain ? <Text style={s.text}>{prose(plain[lang])}</Text> : null}
            </View>
          </ScrollView>
          <View style={ui.close}>
            <Close label={lang === 'ru' ? 'Закрыть' : 'Close'} onPress={onClose} floats />
          </View>
          <View style={ui.foot}>
            <MainKey onPress={onClose}>{lang === 'ru' ? 'Понятно' : 'Got it'}</MainKey>
          </View>
        </View>
      </View>
    </Modal>
  );
}

/** The sheet comes up a little too far and back, so it goes on below the edge of the screen. */
const BELOW = 28;
const ui = StyleSheet.create({
  over: { flex: 1, justifyContent: 'flex-end' },
  middle: { justifyContent: 'center', alignItems: 'center' },
  shade: { backgroundColor: 'rgba(8,18,14,0.5)' },
  card: { overflow: 'hidden', backgroundColor: c.card },
  sheet: {
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingBottom: BELOW,
    marginBottom: -BELOW,
  },
  floating: { width: 440, borderRadius: 28, boxShadow: '0 24px 60px rgba(8,18,14,0.35)' },
  scroll: { flexGrow: 0 },
  picture: { aspectRatio: 4 / 3 },
  whole: { height: '100%', borderRadius: 0 },
  texts: { paddingHorizontal: 16, paddingVertical: 18, gap: 14 },
  close: { position: 'absolute', left: 8, top: 10 },
  foot: { paddingHorizontal: 16, paddingBottom: 16 },
});
