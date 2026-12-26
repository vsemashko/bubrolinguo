import React, { useEffect, useRef, type ReactNode } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import type { MascotId } from '../mascots/assignment';
import { Performer } from '../mascots/Mascot';
import { friendsOf } from '../mascots/show';
import { burst } from '../ui/burst';
import { Pill, type Glyph } from '../ui/Key';
import { after, motion } from '../ui/motion';
import { c, display } from '../ui/paint';
import { Text } from '../ui/Text';
import { useFlat, useRoom, useWide } from '../ui/Theme';
import { useGrowth } from '../ui/useGrowth';
import { Scroller } from './Scroller';

export type Mood = 'right' | 'wrong' | 'calm';
const moods = {
  right: { ground: c.right, ink: c.rightInk, icon: 'checkmark' },
  wrong: { ground: c.wrong, ink: c.wrongInk, icon: 'close' },
  calm: { ground: c.goldSoft, ink: c.goldText, icon: 'chatbubble-ellipses' },
} as const satisfies Record<Mood, { ground: string; ink: string; icon: Glyph }>;

/**
 * The band under the answers: help and the main button, and later the verdict. It is as high
 * before the answer as after it, so nothing jumps. A long verdict lets it grow.
 */
export function Foot({
  mood,
  opened,
  low,
  slim,
  dense,
  inline,
  above,
  action,
  children,
}: {
  /** Set once the answer is in. */
  mood?: Mood;
  /** Only as high as its button. */
  low?: boolean;
  /** Only a hint, in one line. */
  slim?: boolean;
  /** The answers above need the room. */
  dense?: boolean;
  /** Help is a few signs beside the button. */
  inline?: boolean;
  /** Something to read above all of it. */
  above?: ReactNode;
  /** Changes when more of the verdict is shown. */
  opened?: unknown;
  action?: ReactNode;
  children?: ReactNode;
}) {
  const wide = useWide();
  const full = useRoom() === 'full' && !dense;
  const box = useRef<View>(null);
  useGrowth(box, mood + ' ' + String(opened));
  return (
    <View
      ref={box}
      style={[
        ui.band,
        mood && !wide && ui.shrink,
        !full && ui.denseBand,
        wide && ui.wideBand,
        low && ui.lowBand,
        slim && ui.slimBand,
      ]}
    >
      <View
        key={mood ?? 'open'}
        style={[
          ui.inner,
          wide && ui.wideInner,
          slim && ui.slimInner,
          mood && [ui.verdict, motion.rise, { backgroundColor: moods[mood].ground }],
          mood && !full && ui.denseVerdict,
        ]}
      >
        {above ? <View style={ui.above}>{above}</View> : null}
        <View style={[ui.content, wide ? ui.row : inline && ui.inline]}>
          {children || wide ? (
            <View style={[!inline && ui.help, wide && ui.wideHelp]}>{children}</View>
          ) : null}
          {action ? <View style={wide ? ui.action : inline && ui.rest}>{action}</View> : null}
        </View>
      </View>
    </View>
  );
}

/** What came of the answer: a mark, a word about it, and whatever has to be said besides. */
export function Outcome({
  mood,
  title,
  aside,
  paper = 0,
  children,
}: {
  mood: Mood;
  title: string;
  aside?: ReactNode;
  /** How much paper flies: nothing for a mistake, a lot for a long run. */
  paper?: number;
  children?: ReactNode;
}) {
  const mark = useRef<View>(null);
  const room = useRoom();
  const { width, height } = useWindowDimensions();
  const panel = useFlat() ? width * 0.57 : width;
  const narrow = panel < 400;
  const { ink, icon } = moods[mood];
  useEffect(() => {
    if (paper) burst(mark.current, paper);
  }, [paper]);
  return (
    <Scroller
      style={[ui.scroll, room !== 'full' && ui.lowScroll, height < 600 && ui.tightScroll]}
      contentContainerStyle={ui.outcome}
    >
      {panel >= 350 ? (
        <View
          ref={mark}
          style={[ui.mark, narrow && ui.smallMark, motion.pop, { backgroundColor: ink }]}
        >
          <Ionicons
            accessible={false}
            name={icon}
            size={narrow ? 22 : 26}
            color={moods[mood].ground}
          />
        </View>
      ) : null}
      <View style={ui.words}>
        <View style={ui.line}>
          <Text
            accessibilityLiveRegion="polite"
            style={[ui.title, narrow && ui.smallTitle, { color: ink }]}
          >
            {title}
          </Text>
          {aside}
        </View>
        {children}
      </View>
    </Scroller>
  );
}

/**
 * A quiet action under the answers: a hint, "I can't listen now". `bare`: only its sign, `flat`:
 * the sign and the word in one line.
 */
export function Tool({
  bare,
  flat,
  ...props
}: Omit<React.ComponentProps<typeof Pill>, 'stacked'> & { bare?: boolean; flat?: boolean }) {
  return <Pill {...props} stacked={!useWide() && !flat} bare={bare} />;
}

/** Opens the explanation of a right answer. */
export const Why = ({ label, onPress }: { label: string; onPress: () => void }) => (
  <Pill label={label} color={c.rightInk} onPress={onPress} style={ui.why} />
);

/** Two friends look out from behind the band when it goes really well. */
export function Friends({ of, reduced }: { of: MascotId; reduced?: boolean }) {
  return (
    <View style={ui.friends} pointerEvents="none">
      {friendsOf(of).map((id, i) => (
        <View key={id} style={[ui.friend, motion.peek, after(2 + i * 4)]}>
          <Performer
            presenter={{ id, reduced }}
            size={128}
            cue={{ act: 'lesson_complete', id: 'run' }}
          />
        </View>
      ))}
    </View>
  );
}

const ui = StyleSheet.create({
  band: { minHeight: 148, justifyContent: 'flex-end', overflow: 'hidden' },
  // When the stage needs more room, only the explanation scrolls. The key keeps its full height.
  shrink: { flexShrink: 1 },
  denseBand: { minHeight: 82 },
  wideBand: { minHeight: 98, marginTop: 'auto', borderTopWidth: 2, borderColor: c.outline },
  lowBand: { minHeight: 84 },
  slimBand: { minHeight: 56 },
  inner: { flexGrow: 1, paddingTop: 10, paddingHorizontal: 16, paddingBottom: 14 },
  slimInner: { paddingTop: 2, paddingBottom: 8 },
  wideInner: { justifyContent: 'center', paddingHorizontal: 24 },
  // It slides up too far and comes back, so it goes on below the edge of the screen.
  verdict: { flexShrink: 1, paddingTop: 16, paddingBottom: 38, marginBottom: -24 },
  denseVerdict: { paddingTop: 10, paddingBottom: 34 },
  content: {
    flexGrow: 1,
    flexShrink: 1,
    width: '100%',
    maxWidth: 760,
    alignSelf: 'center',
    gap: 10,
  },
  above: { width: '100%', maxWidth: 760, alignSelf: 'center', paddingBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 24 },
  inline: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  rest: { flex: 1 },
  help: { flexGrow: 1, flexShrink: 1, justifyContent: 'center' },
  wideHelp: { flex: 1 },
  action: { width: 230 },
  scroll: { maxHeight: 260 },
  lowScroll: { maxHeight: 208 },
  // The main key has to stay on the screen.
  tightScroll: { maxHeight: 148 },
  outcome: { flexDirection: 'row', gap: 12, paddingBottom: 6 },
  mark: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  smallMark: { width: 32, height: 32, marginTop: 5 },
  words: { flex: 1, minWidth: 0, gap: 4 },
  line: { flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 42 },
  title: { flex: 1, minWidth: 0, fontSize: 23, lineHeight: 28, ...display },
  smallTitle: { fontSize: 18, lineHeight: 23 },
  why: { minHeight: 36, borderRadius: 18, borderWidth: 2, borderColor: c.rightLine },
  friends: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 120,
    height: 128,
    overflow: 'hidden',
    flexDirection: 'row',
    justifyContent: 'space-evenly',
  },
  friend: { width: 128, height: 128 },
});
