import React, { useState } from 'react';
import { ScrollView, StyleSheet, type ScrollViewProps } from 'react-native';
import { web } from '../ui/motion';

/** Scrolls when it has to, and then the lower edge fades, so that nobody misses the rest. */
export function Scroller({
  onScroll,
  style,
  ...props
}: Omit<ScrollViewProps, 'onLayout' | 'onContentSizeChange' | 'scrollEventThrottle'>) {
  const [box, setBox] = useState(0);
  const [content, setContent] = useState(0);
  const [end, setEnd] = useState(false);
  return (
    <ScrollView
      {...props}
      style={[ui.scroll, box > 0 && content - box > 4 && !end && ui.more, style]}
      onLayout={(e) => setBox(e.nativeEvent.layout.height)}
      onContentSizeChange={(_, height) => setContent(height)}
      scrollEventThrottle={60}
      onScroll={(e) => {
        const { contentOffset, contentSize, layoutMeasurement } = e.nativeEvent;
        setEnd(contentOffset.y + layoutMeasurement.height > contentSize.height - 4);
        onScroll?.(e);
      }}
    />
  );
}

const ui = StyleSheet.create({
  scroll: { flexGrow: 0 },
  more: web({ maskImage: 'linear-gradient(black calc(100% - 26px), transparent)' }),
});
