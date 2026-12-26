import React, {
  createContext,
  Fragment,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  Platform,
  Pressable,
  StyleSheet,
  View,
  type GestureResponderEvent,
  type TextStyle,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { motion } from '../ui/motion';
import { c } from '../ui/paint';
import { Span, Text } from '../ui/Text';
import { FAST, tied } from '../ui/type';
import { glossParts, joined, translation, type Words } from './words';
import { pressedAt, release } from './keys';
import type { Lang, Lesson, Task } from './schema';

/** The dictionary of the whole course. */
export const Dictionary = createContext<Words>({});
/** Who knows the page of a word by any of its forms, and who opens it. */
export const Pages = createContext<
  { find: (text: string) => string | undefined; open: (name: string) => void } | undefined
>(undefined);

/** The room of the bubble above the word, or below a word at the top of the screen. */
const [WIDTH, HEIGHT] = [208, 100];

/** Words with a translation, and the one small bubble that shows it. */
export function useGloss(lesson: Lesson, task: Task, lang: Lang, say: (word: string) => void) {
  const words = useContext(Dictionary);
  const pages = useContext(Pages);
  const frame = useRef<View>(null);
  const [bubble, setBubble] = useState<{
    label: string;
    /** The word it stands above, which is marked meanwhile. */
    spot: string;
    page?: string;
    /** In the frame. */
    place: { left: number; top?: number; bottom?: number };
    /** In the window. */
    corner: [number, number];
  }>();
  const hide = () => setBubble(undefined);
  function showWord(e: GestureResponderEvent, key: string, spot: string) {
    e.stopPropagation();
    release();
    say(key);
    const [pageX, pageY] = pressedAt(e);
    const label = translation(key, lesson, words)![lang];
    const page = pages?.find(key);
    frame.current?.measureInWindow((x, y, width, height) => {
      const left = Math.max(8, Math.min(width - WIDTH - 8, pageX - x - WIDTH / 2));
      const top = pageY - y;
      const place = top < 120 ? { left, top: top + 18 } : { left, bottom: height - top + 36 };
      const corner = pageY + (top < 120 ? 18 : -36 - HEIGHT);
      setBubble({ label, spot, page, place, corner: [x + left, corner] });
    });
  }
  /** A touch puts the bubble away, unless it is on its key. */
  function touch({ nativeEvent: { pageX, pageY } }: GestureResponderEvent) {
    if (!bubble) return false;
    const [x, y] = [pageX - bubble.corner[0], pageY - bubble.corner[1]];
    if (!bubble.page || x < 0 || x > WIDTH || y < 0 || y > HEIGHT) hide();
    return false;
  }
  /** `upTo`: how many letters the voice has read. The rest of the text waits for it. */
  function gloss(text: string, upTo = Infinity, loose = false) {
    let end = 0;
    const parts = joined(glossParts(loose ? text : tied(text), lesson, task, words));
    const set = parts.map(({ before = '', text: part, key, after = '', asked }, i) => {
      const waits = end >= upTo && ui.waits;
      end += before.length + part.length + after.length;
      if (!key)
        return asked || waits ? (
          <Span key={i} style={[asked && ui.asked, waits]}>
            {part}
          </Span>
        ) : (
          part
        );
      // Every word is a box of its own, so that a phrase can go on in the next line.
      // Punctuation stays with the word it stands at.
      const all = part.split(' ');
      const spot = i + ' ' + text;
      return (
        <Span key={i} style={[waits, bubble?.spot === spot && ui.told]}>
          {all.map((word, n) => (
            <Fragment key={n}>
              {n ? <Span style={ui.gloss}> </Span> : null}
              <Span
                accessibilityRole="button"
                style={[ui.tap, ui.together]}
                onPress={(e) => showWord(e, key, spot)}
              >
                {n ? null : before}
                <Span style={ui.gloss}>{word}</Span>
                {n < all.length - 1 ? null : after}
              </Span>
            </Fragment>
          ))}
        </Span>
      );
    });
    // A line may break beside a box, so what is tied together needs a common one. Every word has the
    // key of its place in the sentence, and a common box may not take one of these.
    const runs: { from: number; words: ReactNode[] }[] = [];
    set.forEach((word, i) => {
      if (i && (parts[i].text === FAST || parts[i - 1].text === FAST))
        runs.at(-1)!.words.push(word);
      else runs.push({ from: i, words: [word] });
    });
    return runs.map(({ from, words }) =>
      words.length > 1 ? (
        <Span key={'tied ' + from} style={ui.together}>
          {words}
        </Span>
      ) : (
        words[0]
      )
    );
  }
  const page = bubble?.page;
  const tooltip = bubble ? (
    <View
      key={bubble.label + bubble.corner}
      pointerEvents="box-none"
      style={[ui.tooltip, motion.appear, bubble.place]}
    >
      <View pointerEvents={page ? 'auto' : 'none'} style={ui.bubble}>
        <Text accessibilityLiveRegion="polite" style={ui.translation}>
          {bubble.label}
        </Text>
        {page ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={(lang === 'ru' ? 'Подробнее: ' : 'More about ') + page}
            hitSlop={12}
            onPress={() => {
              hide();
              pages!.open(page);
            }}
            style={ui.more}
          >
            <Text style={ui.moreText}>{lang === 'ru' ? 'Подробнее' : 'More'}</Text>
            <Ionicons name="chevron-forward" size={15} color={c.page} />
          </Pressable>
        ) : null}
      </View>
    </View>
  ) : null;
  return { frame, gloss, tooltip, open: !!bubble, hide, touch };
}

const ui = StyleSheet.create({
  together: Platform.select({ web: { whiteSpace: 'nowrap' }, default: {} }) as TextStyle,
  told: { backgroundColor: c.goldSoft, borderRadius: 6 },
  gloss: {
    textDecorationLine: 'underline',
    textDecorationStyle: 'dotted',
    textDecorationColor: c.dots,
    // Under the tails of ą and ę, which are half of the grammar.
    ...Platform.select({
      web: { textUnderlineOffset: '0.42em', textDecorationThickness: 2 },
    }),
  },
  tap: Platform.select({ web: { cursor: 'pointer' }, default: {} }) as TextStyle,
  asked: { color: c.fresh },
  waits: { opacity: 0.62 },
  tooltip: { position: 'absolute', width: WIDTH, zIndex: 3, alignItems: 'center' },
  bubble: {
    backgroundColor: c.ink,
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 14,
    alignItems: 'center',
  },
  translation: {
    color: c.page,
    fontSize: 17,
    lineHeight: 22,
    fontWeight: '700',
    textAlign: 'center',
  },
  more: { flexDirection: 'row', alignItems: 'center', gap: 2, paddingTop: 5, opacity: 0.8 },
  moreText: { color: c.page, fontSize: 14, lineHeight: 18, fontWeight: '700' },
});
