import React, { useCallback, useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import type { Glyph } from '../../ui/Key';
import { after, theatre, web } from '../../ui/motion';
import { c } from '../../ui/paint';
import { Text } from '../../ui/Text';
import { Art } from './Art';
import { caption, fitting, type Fact } from './finish-facts';
import type { Lang } from '../schema';
import { seal, ticket } from './stage-art';
import type { Box } from './stage-frame';

/** A number on the ticket. `label` says whose it is, when it is not about the lesson. */
export type Entry = { fact: Fact; label?: string; won?: boolean };

const COUNT = 480;
/** Runs from nothing to the value. `wait` is the pause before it starts. */
function useCount(value: number, wait: number, still: boolean) {
  const [at, setAt] = useState(0);
  useEffect(() => {
    if (still) return;
    const from = performance.now() + wait;
    let request = requestAnimationFrame(function tick(now) {
      const t = Math.max(0, Math.min(1, (now - from) / COUNT));
      setAt(value * (1 - (1 - t) ** 3));
      if (t < 1) request = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(request);
  }, [value, wait, still]);
  return still ? value : at;
}

const ROUND = 2 * Math.PI * 24;
/** How much of the lesson was right at once: a ring that fills, printed on the ticket. */
const ring = (share: number) => () =>
  `<circle cx="28" cy="28" r="24" fill="none" stroke="${c.goldLip}" stroke-width="6.5"/>` +
  (share > 0.004
    ? `<circle cx="28" cy="28" r="24" fill="none" stroke="${c.goldInk}" stroke-width="6.5" stroke-linecap="round" stroke-dasharray="${share * ROUND} ${ROUND}" transform="rotate(-90 28 28)"/>`
    : '');

const written = ({ fact: { value, of }, label, fact }: Entry, lang: Lang) =>
  `${value}${of ? (lang === 'ru' ? ' из ' : ' of ') + of : ''} ` + (label ?? caption(fact, lang));

/** One number, what it is about, and for the score a ring around the sign of the lesson. */
function Part({
  entry,
  icon,
  clean,
  lang,
  wait,
  still,
}: {
  entry: Entry;
  /** Only the first part of a lesson has a sign. */
  icon?: Glyph;
  clean?: boolean;
  lang: Lang;
  /** When it begins to count, in milliseconds. */
  wait: number;
  still: boolean;
}) {
  const { value, of } = entry.fact;
  const at = useCount(value, wait, still);
  return (
    <>
      {icon ? (
        <View style={ui.badge} aria-hidden>
          {of ? (
            <View style={StyleSheet.absoluteFill}>
              <Art box="0 0 56 56" draw={ring(at / of)} />
            </View>
          ) : null}
          <Ionicons name={icon} size={of ? 21 : 32} color={c.goldInk} />
          {clean ? (
            <View style={[ui.seal, theatre.stamp, after(1, wait + COUNT)]}>
              <Art box="0 0 120 140" draw={seal} />
              <Text style={ui.sealed}>{'BEZ\nBŁĘDU'}</Text>
            </View>
          ) : null}
        </View>
      ) : null}
      <View accessible role="img" accessibilityLabel={written(entry, lang)}>
        <Text aria-hidden style={[ui.number, !icon && ui.centered]}>
          {entry.won ? <Ionicons name="trophy" size={22} style={ui.cup} /> : null}
          {Math.round(at)}
          {of ? (lang === 'ru' ? ' из ' : ' of ') + of : null}
        </Text>
        <Text aria-hidden style={[ui.caption, !icon && ui.centered]}>
          {entry.label ?? caption(entry.fact, lang)}
        </Text>
      </View>
    </>
  );
}

/**
 * What stays in the hand after the performance: a ticket with the title of the lesson and its result.
 * It comes out of the edge of the stage, the numbers count up, and a clean one is sealed.
 */
export function Ticket({
  title,
  icon,
  entries,
  clean = false,
  lang,
  wait,
  still,
}: {
  title: string;
  /** The sign of the lesson. */
  icon: Glyph;
  entries: Entry[];
  /** Everything was right at once. */
  clean?: boolean;
  lang: Lang;
  wait: number;
  still: boolean;
}) {
  const [box, setBox] = useState<Box>();
  const [band, setBand] = useState(0);
  // Where one part ends and the next one begins, by its number.
  const [tears, setTears] = useState<Record<number, number>>({});
  const shown = fitting(entries, box?.width);
  const list = shown
    .map((_, i) => tears[i])
    .filter(Boolean)
    .join(' ');
  const draw = useCallback(
    () => (box ? ticket(box.width, box.height, band, list ? list.split(' ').map(Number) : []) : ''),
    [box, band, list]
  );
  return (
    <View
      style={[ui.ticket, theatre.issued, after(1, wait)]}
      onLayout={({ nativeEvent }) => setBox(nativeEvent.layout)}
    >
      <View style={StyleSheet.absoluteFill} aria-hidden>
        <Art draw={draw} />
      </View>
      <View
        style={[ui.band, clean && ui.beside]}
        onLayout={({ nativeEvent }) => setBand(nativeEvent.layout.height)}
      >
        <Text style={ui.title}>{title}</Text>
      </View>
      <View style={ui.parts}>
        {shown.map((entry, i) => {
          const main = !i && !entry.label;
          // The score keeps to the left edge, where its seal is. Any other number shares the room.
          const score = main && !!entry.fact.of && shown.length > 1;
          return (
            <View
              key={i}
              onLayout={({ nativeEvent: { layout } }) =>
                i && setTears((t) => ({ ...t, [i]: layout.x }))
              }
              style={[ui.part, main && ui.main, main && clean && ui.clean, score && ui.score]}
            >
              <Part
                {...{ entry, lang, still }}
                icon={main ? icon : undefined}
                clean={main && clean}
                wait={wait + 200 + i * 120}
              />
            </View>
          );
        })}
      </View>
    </View>
  );
}

const ui = StyleSheet.create({
  ticket: {
    // Without drawings it is a plain gold card.
    borderRadius: 16,
    backgroundColor: c.gold,
    ...web({
      backgroundColor: 'transparent',
      filter: 'drop-shadow(0 6px 10px rgba(16,32,24,0.2))',
    }),
  },
  band: { paddingVertical: 5, paddingHorizontal: 20 },
  // The seal lies over the beginning of the header.
  beside: { paddingLeft: 86 },
  title: {
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '800',
    textAlign: 'center',
    color: c.goldInk,
    ...web({ textWrap: 'balance' }),
  },
  parts: { flexDirection: 'row', paddingHorizontal: 5 },
  // Every part is as wide as its words want it, and never narrower than the longest of them.
  part: {
    flexGrow: 1,
    flexShrink: 1,
    paddingTop: 10,
    paddingBottom: 13,
    paddingHorizontal: 4,
    ...web({ minWidth: 'min-content' }),
  },
  main: {
    flexShrink: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 9,
    paddingLeft: 11,
    paddingRight: 8,
  },
  // The seal is wider than the ring under it, and the number keeps its distance from it.
  clean: { paddingLeft: 8, gap: 15 },
  score: { flexGrow: 0 },
  badge: { width: 50, height: 50, alignItems: 'center', justifyContent: 'center' },
  number: {
    fontSize: 24,
    lineHeight: 29,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
    color: c.goldInk,
  },
  cup: { marginRight: 6 },
  caption: { fontSize: 13, lineHeight: 16, fontWeight: '700', color: c.goldInk },
  centered: { textAlign: 'center' },
  // It covers the whole ring, and its ribbons hang over the edge: it was the last thing to come.
  seal: {
    position: 'absolute',
    left: -26,
    top: -32,
    width: 88,
    height: 103,
    transform: [{ rotate: '-9deg' }],
    ...web({ filter: 'drop-shadow(0 3px 3px rgba(87,58,0,0.45))' }),
  },
  sealed: {
    position: 'absolute',
    top: 35,
    width: '100%',
    fontSize: 14,
    lineHeight: 14,
    fontWeight: '900',
    textAlign: 'center',
    color: c.goldInk,
  },
});
