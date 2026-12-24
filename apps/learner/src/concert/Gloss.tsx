import React, { useRef, useState } from 'react';
import { Platform, StyleSheet, Text, View, type GestureResponderEvent } from 'react-native';
import { glossParts } from './words';
import { release } from './keys';
import { ink } from './design';
import type { Lang, Lesson, Task } from './schema';

/** Words with a translation, and the one small bubble that shows it. */
export function useGloss(lesson: Lesson, task: Task, lang: Lang, say: (word: string) => void) {
  const frame = useRef<View>(null);
  const [bubble, setBubble] = useState<{ label: string; left: number; top: number }>();
  function showWord(e: GestureResponderEvent, key: string) {
    e.stopPropagation();
    release();
    say(key);
    const { pageX, pageY } = e.nativeEvent;
    const label = lesson.glossary![key][lang];
    frame.current?.measureInWindow((x, y, width) => {
      const left = Math.max(8, Math.min(width - 216, pageX - x - 104));
      const top = pageY - y;
      setBubble({ label, left, top: top < 120 ? top + 18 : top - 100 });
    });
  }
  const gloss = (text: string) =>
    glossParts(text, lesson, task).map(({ text: part, key }, i) =>
      key ? (
        <Text key={i} accessibilityRole="button" style={ui.gloss} onPress={(e) => showWord(e, key)}>
          {part}
        </Text>
      ) : (
        part
      )
    );
  const tooltip = bubble ? (
    <View pointerEvents="none" style={[ui.tooltip, { left: bubble.left, top: bubble.top }]}>
      <Text accessibilityLiveRegion="polite" style={ui.translation}>
        {bubble.label}
      </Text>
    </View>
  ) : null;
  return { frame, gloss, tooltip, open: !!bubble, hide: () => setBubble(undefined) };
}

const ui = StyleSheet.create({
  gloss: {
    textDecorationLine: 'underline',
    textDecorationStyle: 'dotted',
    textDecorationColor: '#769786',
    ...Platform.select({ web: { textUnderlineOffset: 4, cursor: 'pointer' } }),
  },
  tooltip: {
    position: 'absolute',
    width: 208,
    height: 64,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  translation: {
    backgroundColor: ink,
    color: 'white',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 14,
    fontSize: 16,
    lineHeight: 21,
    fontWeight: '600',
    textAlign: 'center',
  },
});
