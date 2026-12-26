import React, { useEffect, useRef, type RefObject } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { hasKeys } from '../../concert/keys';
import { local, type Lang, type Lesson } from '../../concert/schema';
import { s } from '../../concert/design';
import { burst } from '../../ui/burst';
import { motion, steps, theatre, web } from '../../ui/motion';
import { c, displaySmall } from '../../ui/paint';
import { Text } from '../../ui/Text';
import { gapAt, look, NOW, STONE, type Stone as Place, type StoneState } from './road.ts';
import { Sign } from '../Signs';

/** Its colour, the colour of its sign, and its side. */
function paint(state: StoneState, l: Lesson, last: boolean) {
  const { ink, ground } = look(l.kind, last);
  if (state === 'done') return { body: c.gold, ink: c.goldInk, side: c.goldLip };
  if (state === 'now') return { body: c.main, ink: c.mainInk, side: c.mainLip };
  // One that was passed over can be done, so it is as clear as the ones behind.
  return { body: c[ground], ink: c[ink], side: state === 'open' ? c[ink] : c[ground] };
}

/** A lesson on the road. Its title stands inside the bend and can be pressed as well. */
export function Stone({
  at,
  lesson,
  last,
  state,
  action,
  lang,
  share,
  place,
  fresh,
  onOpen,
}: {
  at: Place;
  lesson: Lesson;
  last: boolean;
  state: StoneState;
  /** What a press does. */
  action: string;
  lang: Lang;
  /** How much of it is already done, when it was left in the middle. */
  share: number;
  /** Finds the current stone, and the one that has just been done. */
  place?: RefObject<View | null>;
  /** The learner comes back from this lesson and has done it. */
  fresh: boolean;
  onOpen: () => void;
}) {
  const current = state === 'now';
  const size = current ? NOW : STONE;
  const right = at.side > 0;
  const { body, ink, side } = paint(state, lesson, last);
  const title = local(lesson.title, lang);
  const goal = local(lesson.goal, lang);
  /** On a very small phone a long word needs the whole line. */
  const loose = at.room < 150;
  const seat = useRef<View>(null);
  // Paper flies when the green has come off and the gold is out.
  useEffect(() => {
    if (!fresh) return;
    const timer = setTimeout(() => burst(seat.current, 16), 440);
    return () => clearTimeout(timer);
  }, [fresh]);
  return (
    <Pressable
      ref={place}
      accessibilityRole="button"
      accessibilityLabel={[action, title, ...(current ? [goal] : [])].join(' · ')}
      onPress={onOpen}
      style={[
        ui.row,
        right
          ? { right: `calc(100% - ${at.x + size / 2}px)` as never }
          : [ui.turned, { left: at.x - size / 2 }],
        {
          top: at.y - ROW / 2,
          maxWidth: at.room + size + gapAt(current),
          gap: gapAt(current),
          // The frame of the keyboard goes around the ring.
          outlineOffset: current ? 18 : 6,
        },
      ]}
    >
      {({ pressed, hovered }: { pressed: boolean; hovered?: boolean }) => {
        // It rises a little towards the pointer and gives way under the finger.
        const high = pressed ? 0 : (current ? 8 : 7) + (hovered ? 3 : 0);
        const lip = `0 ${high}px 0 `;
        return (
          <>
            <View style={[ui.words, right && ui.toRight]}>
              <Text
                loose={loose}
                style={[
                  s.name,
                  loose && ui.shortTitle,
                  right && ui.right,
                  state === 'ahead' && ui.quiet,
                  hovered && { color: c.ink },
                ]}
              >
                {title}
              </Text>
              {current ? (
                <Text
                  loose={loose}
                  style={[s.small, loose && ui.shortGoal, ui.quiet, right && ui.right]}
                >
                  {goal}
                </Text>
              ) : null}
            </View>
            <View
              ref={seat}
              style={[ui.seat, { width: size, height: size * 0.92 }, current && steps.wakes]}
            >
              {current ? <Halo share={share} /> : null}
              <View
                style={[
                  ui.disc,
                  motion.key,
                  {
                    borderRadius: size / 2,
                    backgroundColor: body,
                    // The side of a soft stone is the stone itself, only darker.
                    boxShadow: `${LIGHT}, ${state === 'ahead' ? `${lip} rgba(10,24,18,0.2), ` : ''}${lip} ${side}`,
                    transform: [{ translateY: 7 - high }],
                  },
                ]}
              >
                <Sign name={look(lesson.kind, last).sign} size={size * 0.5} color={ink} />
              </View>
              {fresh ? (
                <View style={[ui.disc, ui.coat, steps.sheds]}>
                  <Sign name={look(lesson.kind, last).sign} size={size * 0.5} color={c.mainInk} />
                </View>
              ) : null}
              {state === 'done' ? (
                <View style={[ui.tick, fresh && [theatre.stamp, STAMPED]]}>
                  <Sign name="check" size={15} color={c.goldText} />
                </View>
              ) : null}
              {current ? <Label text={action} /> : null}
            </View>
          </>
        );
      }}
    </Pressable>
  );
}

/** Light on the upper edge. */
const LIGHT = 'inset 0 3px 0 rgba(255,255,255,0.3)';
const STAMPED = web({ animationDelay: '430ms' });
const ROW = 90;

/** The ring around the current stone breathes, and a gentle light goes out from it. */
function Halo({ share }: { share: number }) {
  return (
    <View style={[ui.halo, steps.opens]}>
      <View style={[ui.light, motion.ring]} />
      <View
        style={[
          ui.ring,
          motion.breathe,
          web({
            borderWidth: 0,
            backgroundImage: `conic-gradient(${c.gold} ${share * 100}%, ${c.rightLine} 0)`,
            maskImage:
              'radial-gradient(closest-side, transparent calc(100% - 7px), #000 calc(100% - 6px))',
          }),
        ]}
      />
    </View>
  );
}

function Label({ text }: { text: string }) {
  return (
    // The road arrives first.
    <View style={[ui.label, motion.pop, web({ animationDelay: 'calc(320ms + var(--late, 0ms))' })]}>
      <View style={[ui.flag, motion.bob]}>
        <View style={ui.tail} />
        <Text style={ui.start}>{text}</Text>
        {hasKeys ? (
          <View style={ui.cap}>
            <Text style={ui.enter}>Enter</Text>
          </View>
        ) : null}
      </View>
    </View>
  );
}

const ui = StyleSheet.create({
  row: {
    position: 'absolute',
    height: ROW,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 24,
    // The keyboard does not leave it under the name of the unit or under the edge of the screen.
    ...web({ scrollMarginTop: 100, scrollMarginBottom: 60 }),
  },
  turned: { flexDirection: 'row-reverse' },
  // No flake of snow shines through a letter at night.
  words: {
    flexShrink: 1,
    gap: 3,
    ...web({
      textWrap: 'balance',
      textShadow: '0 0 3px var(--halo), 0 0 7px var(--halo)',
    }),
  },
  toRight: { alignItems: 'flex-end' },
  shortTitle: { fontSize: 16, lineHeight: 20 },
  shortGoal: { fontSize: 14, lineHeight: 18 },
  // A very long word breaks instead of leaving the page.
  right: { textAlign: 'right', maxWidth: '100%' },
  quiet: { color: c.trail },
  seat: { alignItems: 'center' },
  disc: { width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center' },
  coat: {
    position: 'absolute',
    borderRadius: STONE / 2,
    backgroundColor: c.main,
    boxShadow: `${LIGHT}, 0 7px 0 ${c.mainLip}`,
  },
  tick: {
    position: 'absolute',
    right: -5,
    bottom: -10,
    width: 27,
    height: 27,
    borderRadius: 14,
    borderWidth: 3,
    borderColor: c.goldSoft,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: c.card,
  },
  halo: { position: 'absolute', left: -14, right: -14, top: -14, bottom: -22 },
  // It goes as far as the text and no further.
  light: {
    ...StyleSheet.absoluteFillObject,
    margin: 8,
    borderRadius: 70,
    backgroundColor: c.rightLine,
    opacity: 0,
  },
  ring: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 70,
    borderWidth: 6,
    borderColor: c.rightLine,
  },
  label: {
    position: 'absolute',
    bottom: '100%',
    width: 200,
    marginBottom: 20,
    alignItems: 'center',
  },
  flag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: c.outline,
    backgroundColor: c.card,
  },
  tail: {
    position: 'absolute',
    left: '50%',
    bottom: -9,
    width: 15,
    height: 15,
    marginLeft: -7.5,
    borderBottomWidth: 2,
    borderRightWidth: 2,
    borderBottomRightRadius: 4,
    borderColor: c.outline,
    backgroundColor: c.card,
    transform: [{ rotate: '45deg' }],
  },
  start: { fontSize: 17, lineHeight: 22, ...displaySmall, color: c.main },
  cap: {
    paddingHorizontal: 6,
    paddingVertical: 1,
    marginRight: -6,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: c.outline,
  },
  enter: { fontSize: 14, lineHeight: 18, fontWeight: '700', color: c.muted },
});
