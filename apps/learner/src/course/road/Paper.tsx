import React, { useEffect, useRef, type ReactNode } from 'react';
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
import { motion, web } from '../../ui/motion';
import { c } from '../../ui/paint';
import { useWide } from '../../ui/Theme';
import { useWayBack } from '../../ui/useWayBack';
import { noRing } from '../Example';
import { isIdle } from '../onstage';

/** A sheet of paper over the road. On a phone it comes up from below, on a laptop it floats. */
export function Paper({
  lang,
  width,
  onClose,
  onEnter = onClose,
  header,
  foot,
  children,
}: {
  lang: Lang;
  /** How wide it is on a laptop. */
  width: number;
  onClose: () => void;
  /** What Enter does, when nothing on the sheet has the keyboard. */
  onEnter?: () => void;
  /** Keeps the close button clear of controls that scroll underneath it. */
  header?: ReactNode;
  foot?: ReactNode;
  children: ReactNode;
}) {
  const wide = useWide();
  const { height } = useWindowDimensions();
  const sheet = useRef<View>(null);
  // A screen reader begins with the sheet, and Enter does not press the first key on it.
  useEffect(() => sheet.current?.focus(), []);
  useWayBack(() => onClose());
  useKeys((key) => {
    if (key === 'Escape') onClose();
    else if (key === 'Enter' && isIdle(sheet)) onEnter();
    else return;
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
          ref={sheet}
          tabIndex={-1}
          style={[
            ui.paper,
            noRing,
            { maxHeight: height * 0.94 + (wide ? 0 : BELOW) },
            wide ? [ui.floating, { width: Math.min(width, 1160) }] : ui.sheet,
            wide ? motion.appear : motion.rise,
          ]}
        >
          {header}
          <ScrollView style={ui.scroll}>{children}</ScrollView>
          <View style={ui.close}>
            <Close label={lang === 'ru' ? 'Закрыть' : 'Close'} onPress={onClose} floats />
          </View>
          {foot ? <View style={[s.bottom, !wide && ui.foot]}>{foot}</View> : null}
        </View>
      </View>
    </Modal>
  );
}

/** Black and yellow, as around every building site. */
export const Tape = ({ quiet }: { quiet?: boolean }) => (
  <View aria-hidden style={[ui.tape, quiet && { opacity: 0.45 }]} />
);

/** The sheet comes up a little too far and back, so it goes on below the edge of the screen. */
const BELOW = 28;
const ui = StyleSheet.create({
  over: { flex: 1, justifyContent: 'flex-end' },
  middle: { alignItems: 'center', justifyContent: 'center' },
  shade: { backgroundColor: 'rgba(12,24,18,0.5)' },
  paper: { overflow: 'hidden', backgroundColor: c.page },
  sheet: {
    marginBottom: -BELOW,
    paddingBottom: BELOW,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
  },
  floating: {
    maxWidth: '94%',
    borderRadius: 28,
    boxShadow: '0 0 0 2px var(--outline), 0 24px 60px rgba(8,18,14,0.35)',
  },
  scroll: { flexGrow: 0, flexShrink: 1 },
  close: { position: 'absolute', right: 12, top: 12 },
  foot: { paddingBottom: 14 },
  tape: {
    height: 8,
    backgroundColor: c.gold,
    ...web({
      backgroundImage: `repeating-linear-gradient(-45deg, transparent 0 9px, ${c.goldInk} 9px 18px)`,
    }),
  },
});
