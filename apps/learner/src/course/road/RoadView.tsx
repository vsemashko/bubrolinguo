import React, { startTransition, useEffect, useMemo, useRef, useState } from 'react';
import {
  Platform,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
  type LayoutChangeEvent,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { s } from '../../concert/design';
import type { Profile } from '../../concert/engine';
import { focus, useKeys } from '../../concert/keys';
import { actors, bi, local, type Label, type Lang, type Lesson } from '../../concert/schema';
import { Key, MainKey, Pill } from '../../ui/Key';
import { motion, web } from '../../ui/motion';
import { c } from '../../ui/paint';
import { Text } from '../../ui/Text';
import { useWide } from '../../ui/Theme';
import { Alive } from './Alive';
import { Aside } from './Aside';
import { atlas } from '../atlas.ts';
import { opensAt, path, unitOf, type Topic } from '../course';
import { Atlas } from './Atlas';
import { End, groundOf, Woods } from './End';
import { Gate } from './Gate';
import { advice } from '../hub/hub';
import { Guide } from './Guide';
import { flat, Land, type Reach } from './Land';
import { Tape } from './Paper';
import { Planned } from './Planned';
import type { Practice } from '../practice';
import {
  bendOf,
  closing,
  hostOf,
  isWinter,
  opening,
  visitor,
  waitingFor,
  wayOf,
  type Strip,
} from './road.ts';
import { useOpening, useSide } from './scrolling';
import { Stretch, UNDER, type Places } from './Stretch';
import { RAIL } from '../Tabs';
import { Today } from './Today';
import { FOOT, valanceOf } from './Valance';
import { Weather } from './Weather';

/** How many lessons were done when the road was last on the screen. */
let seen: number | undefined;

/** From here on there is room for a card beside the road. */
const ROOMY = 1180;
const SIDE = 340;
/** What stands on a roof is so high. */
const ON_ROOF = 70;

/** The course is the street where the characters live, and the road leads from house to house. */
export function RoadView({
  topics,
  profile,
  next,
  canOpen,
  recall,
  sets,
  counts,
  clips,
  onOpen,
  onConcert,
  reduced,
}: {
  topics: Topic[];
  profile: Profile;
  next?: Lesson;
  canOpen: (l: Lesson) => boolean;
  /** Ten expressions from memory, a week after a topic. */
  recall?: Lesson;
  /** What can be practised beside the road. */
  sets: Practice[];
  counts: { fresh: number; due: number };
  /** Recordings for the phrases of a unit. */
  clips: Record<string, string>;
  onOpen: (l: Lesson) => void;
  onConcert: () => void;
  reduced?: boolean;
}) {
  const { lang, completed } = profile;
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  const { width: window, height } = useWindowDimensions();
  const wide = useWide();
  const roomy = window >= ROOMY;
  const page = window - (wide ? RAIL : 0);
  const free = page - (roomy ? SIDE : 0);
  const width = Math.min(600, free - 32);
  const reach = useMemo((): Reach => {
    const left = (free - width) / 2;
    // The edge of the page on the right.
    const edge = page - left;
    const behind: Strip = [edge - SIDE + 30, edge - 30];
    return {
      left,
      width: page,
      strips: [[-left, 0], [width, width + left], ...(roomy ? [behind] : [])],
    };
  }, [free, width, page, roomy]);
  const [now] = useState(() => new Date());
  const winter = isWinter(now.getMonth());
  /** The name of a unit lies over the upper edge of the page. */
  const valance = valanceOf(wide);
  const scroller = useRef<ScrollView>(null);
  const places: Places = {
    stone: useRef<View>(null),
    home: useRef<View>(null),
    call: useRef<View>(null),
    fresh: useRef<View>(null),
  };
  const end = useRef<View>(null);
  const lessons = path(topics);
  const done = lessons.filter((l) => completed.includes(l.id)).length;
  const begin = opensAt(topics, profile, next);
  const target = next ? places.stone : end;
  const units = topics.flatMap((t) => t.units);
  const here = next && unitOf(topics, next.id);
  /** The unit the learner has come to. Without a next lesson that is the end of the road. */
  const reached = here ? units.indexOf(here) : units.length;

  /** The learner comes back from a lesson of the road and has done it. The newest one is the first. */
  const [fresh] = useState(() => {
    const [id] = completed;
    const more = seen !== undefined && completed.length > seen;
    return Platform.OS === 'web' && more && lessons.some((l) => l.id === id) ? id : undefined;
  });
  useEffect(() => {
    seen = completed.length;
  }, [completed.length]);

  const { show, keep, again } = useOpening(
    scroller,
    (at, height, opens) => {
      const goal = at(target);
      const house = at(places.home);
      if (!goal || (opens && recall && !next)) return 0;
      // The last call has just begun to ring. The road after it can wait.
      const ringing = opens && !next && begin?.call && at(places.call);
      if (ringing) return Math.max(0, ringing.y - valance - 14);
      if (!next || !here || !house) return closing(goal, height);
      /** Where something begins, with the air above it. */
      const top = (place: typeof end, air: number) => {
        const found = at(place);
        return found && found.y - air;
      };
      /** Where the road of this unit begins. */
      const door = house.y + house.height;
      const { stones, stands } = wayOf(here, reached, width, next.id);
      const now = here.lessons.findIndex((l) => l.id === next.id);
      const waiting = stands[bendOf(now)];
      const stone = goal.y + goal.height / 2;
      return opening(
        stone,
        [
          // A phone on its side has no room for more than the stone and its label.
          stone - 118 - valance,
          door + waiting.y - waiting.high - valance - 14,
          house.y - ON_ROOF,
          opens ? top(places.fresh, valance + 12) : undefined,
        ],
        height,
        {
          call:
            opens && begin?.call
              ? (top(places.fresh, valance + 12) ?? top(places.call, valance + 14))
              : undefined,
          before: [
            { seen: house.y - ON_ROOF, gone: door + FOOT - valance },
            // With its lip and its tick a stone goes from 42 above its middle to 37 below it.
            ...stones.slice(0, now).map(({ y }) => {
              const middle = door + y - valance;
              return { seen: middle - 42, gone: middle + 37 };
            }),
          ],
        }
      );
    },
    next?.id
  );
  const side = useSide(target, next?.id, scroller);
  const back = () => show(!reduced);
  /**
   * After the current lesson, and after a call, the page opens at the next lesson. After another one
   * it stays where it was.
   */
  function open(l: Lesson) {
    if (l.id !== next?.id && l.kind !== 'call') keep();
    onOpen(l);
  }

  /** What lies over the road: the whole course, and on top of it what one unit is about. */
  const [map, setMap] = useState(false);
  const [guide, setGuide] = useState<string>();
  const parts = useMemo(
    () => atlas(topics, { completed, next: next?.id }, canOpen),
    // `canOpen` is a new one every time, but says the same until something is done.
    [topics, completed, next?.id]
  );
  const showMap = () => setMap(true);
  const [building] = parts;
  const planned = building.topics.filter((t) => !t.ready);
  const shown = parts
    .flatMap((part) => part.topics)
    .flatMap((topic) => topic.units.map((unit) => ({ topic, unit })))
    .find(({ unit }) => unit.id === guide);

  /** What is around the learner is drawn first, and the rest of the street when the page is open. */
  const [street, setStreet] = useState(again);
  useEffect(() => {
    const timer = setTimeout(() => startTransition(() => setStreet(true)), 600);
    return () => clearTimeout(timer);
  }, []);
  const middle = here || !recall ? reached : 0;
  /** Those who are in sight already. */
  const busy = begin ? [hostOf(begin.unit)] : [];
  if (next && here) busy.push(hostOf(here), waitingFor(next, hostOf(here)));
  const best = recall ?? advice(sets, counts, profile.paused).lesson;
  const wayOn = best && { label: wayTo(best, counts.due, lang), open: () => open(best) };
  const [mistakes, words] = sets;
  /** Somebody stands on the card, if it is high enough there. */
  const guest = roomy ? 132 : height > 660 ? 104 : 0;

  // As in a lesson, Enter leads on.
  useKeys((key) => {
    const go = next ? () => open(next) : wayOn?.open;
    if (key !== 'Enter' || focus() !== 'none' || !go) return false;
    go();
    return true;
  });

  /** The hills under the building site. It stands on the second one. */
  const last = useMemo(
    () => [
      { x: width / 2, y: 30, fall: 20 },
      { x: width / 2, y: groundOf(page) - 134, fall: 14 },
    ],
    [width, page]
  );
  const rest = useMemo(() => [{ x: width / 2, y: 20, fall: 16 }], [width]);
  let place = -1;
  function stretches(topic: Topic, first: number) {
    return (
      <View key={topic.id} style={ui.flat}>
        <Gate
          {...{ lang, reach, width, winter }}
          number={first + 1}
          title={local(topic.title, lang)}
          done={path([topic]).filter((l) => completed.includes(l.id)).length}
          total={path([topic]).length}
          walked={!first || place < reached}
          first={!first}
          under={UNDER}
          onPress={showMap}
        />
        {topic.units.map((unit, n) => {
          place += 1;
          return (
            <Stretch
              key={unit.id}
              {...{
                unit,
                n,
                place,
                profile,
                next,
                fresh,
                canOpen,
                width,
                reach,
                wide,
                places,
                scroller,
                now,
                reduced,
              }}
              last={n === topic.units.length - 1}
              far={!street && Math.abs(place - middle) > 1}
              behind={place < reached}
              ringing={!!begin?.call && begin.unit === unit}
              onOpen={open}
              onGuide={() => setGuide(unit.id)}
              onAtlas={showMap}
              // A phone finds the unit while it lays out the page.
              onLayout={
                Platform.OS !== 'web' && unit === here && place
                  ? ({ nativeEvent }: LayoutChangeEvent) =>
                      scroller.current?.scrollTo({ y: nativeEvent.layout.y, animated: false })
                  : undefined
              }
            />
          );
        })}
      </View>
    );
  }

  return (
    <View style={s.body}>
      <View style={s.body}>
        <ScrollView
          ref={scroller}
          style={[s.body, ui.scroller]}
          contentContainerStyle={[ui.page, roomy && { paddingRight: SIDE + 16 }]}
        >
          <View style={{ width }}>
            {winter && reduced === false ? <Weather reach={reach} /> : null}
            {recall && !next ? (
              <Aside
                lesson={recall}
                tag={tr('Проверка памяти', 'Memory check')}
                action={wayTo(recall, 0, lang)}
                wayOn
                lang={lang}
                onOpen={() => open(recall)}
              />
            ) : null}
            {topics.map(stretches)}
            <View style={[ui.flat, ui.last]}>
              <Land {...{ reach, winter }} column={width} top={90} bottom={-UNDER} hills={last} />
              <View ref={end}>
                <End
                  {...{ reach, width, lang, winter, reduced }}
                  number={topics.length + 1}
                  place={units.length}
                  walked={!next}
                  next={next ? undefined : wayOn}
                />
              </View>
              <Pill
                icon="musical-notes-outline"
                label={tr('Тихий концерт: все типы заданий', 'Cichy koncert: every exercise type')}
                color={c.trail}
                onPress={onConcert}
                style={ui.concert}
              />
            </View>
            {/* The rest of this part of the course, as far as it is planned. */}
            {(street ? planned : []).map((topic) => (
              <Planned
                key={topic.id}
                {...{ topic, lang, width, reach, winter }}
                number={topic.n}
                place={(topic.n - 1) * topic.units.length}
                under={UNDER}
                scroller={scroller}
                onGuide={(unit) => setGuide(unit.id)}
                onAtlas={showMap}
              />
            ))}
            <View style={[ui.flat, { paddingBottom: wide ? 150 : 100 }]}>
              <Land {...{ reach, winter }} column={width} top={0} bottom={0} hills={rest} />
              <Woods {...{ reach, winter, wide }} />
              <View style={ui.rest}>
                <View style={ui.barrier}>
                  <Tape />
                </View>
                <Text accessibilityRole="header" style={[s.title, ui.middle]}>
                  {tr('Дальше – ещё три части', 'Three more parts after this')}
                </Text>
                <Text style={[s.text, ui.middle]}>
                  {parts
                    .slice(1)
                    .map((part) => local(part.title, lang))
                    .join(' · ')}
                </Text>
                <MainKey onPress={showMap} style={ui.key}>
                  {tr('Весь курс на одном листе', 'The whole course on one sheet')}
                </MainKey>
              </View>
            </View>
          </View>
        </ScrollView>
        {side && next ? (
          <Key
            round={28}
            accessibilityLabel={tr('К следующему шагу', 'Go to the next step')}
            onPress={back}
            style={[ui.back, roomy && { right: SIDE + 24 }, motion.pop]}
          >
            <Ionicons
              accessible={false}
              name={side === 'up' ? 'arrow-up' : 'arrow-down'}
              size={26}
              color={c.ink}
            />
          </Key>
        ) : null}
        {wide ? (
          <View style={roomy ? [ui.side, { top: valance + 8 }] : ui.rail}>
            <Today
              lang={lang}
              done={done}
              total={lessons.length}
              due={counts.due}
              mistakes={mistakes.count}
              small={!roomy}
              onRoad={back}
              onAtlas={showMap}
              onWords={() => open(words.lesson)}
              onMistakes={() => open(mistakes.lesson)}
              figure={
                guest ? (
                  <View style={[ui.guest, { marginBottom: -0.075 * guest }]}>
                    <Alive
                      presenter={{ id: actors[visitor(now.getDay(), busy)], reduced }}
                      size={guest}
                      doing="read"
                    />
                  </View>
                ) : null
              }
            />
          </View>
        ) : null}
        {map ? (
          <Atlas
            {...{ parts, lang }}
            onGuide={(unit) => setGuide(unit.id)}
            onClose={() => setMap(false)}
          />
        ) : null}
        {shown ? (
          <Guide
            key={shown.unit.id}
            it={shown.unit}
            topic={shown.topic.n}
            {...{ profile, clips }}
            onOpen={(l) => {
              setGuide(undefined);
              setMap(false);
              open(l);
            }}
            onClose={() => setGuide(undefined)}
          />
        ) : null}
      </View>
    </View>
  );
}

/** The best thing to do when every lesson is done. */
function wayTo({ id }: Lesson, due: number, lang: Lang) {
  const label: Record<string, Label> = {
    mistakes: bi('Разобрать ошибки', 'Fix my mistakes'),
    words: due ? bi('Вспомнить слова', 'Review words') : bi('Учить 5 слов', 'Learn 5 words'),
    listen: bi('Потренировать слух', 'Practise listening'),
    speak: bi('Поговорить вслух', 'Practise speaking'),
  };
  return local(label[id] ?? bi('Проверить память', 'Test my memory'), lang);
}

const ui = StyleSheet.create({
  flat,
  // What is inside can ask how high the screen is.
  scroller: web({ containerType: 'size' }),
  page: { alignItems: 'center', paddingHorizontal: 16, paddingTop: 12 },
  // With the last bend of the road it fills the screen, so nothing above it is cut.
  last: web({ minHeight: 'calc(100cqh - 72px)' }),
  concert: { alignSelf: 'center', marginTop: 14 },
  rest: { gap: 8, alignItems: 'center', paddingBottom: 70 },
  // Across the end of the road.
  barrier: {
    width: 112,
    marginTop: -5,
    marginBottom: 44,
    borderRadius: 5,
    overflow: 'hidden',
    boxShadow: '0 6px 8px -3px rgba(16,32,48,0.35)',
  },
  middle: { textAlign: 'center', ...web({ textWrap: 'balance' }) },
  key: { marginTop: 8, width: '100%', maxWidth: 360 },
  back: {
    position: 'absolute',
    right: 16,
    bottom: 14,
    width: 56,
    height: 54,
    alignItems: 'center',
    justifyContent: 'center',
  },
  side: { position: 'absolute', right: 24, width: SIDE - 48 },
  // Under the tabs, above the language and the theme. Nothing else needs that room.
  rail: { position: 'absolute', left: 13 - RAIL, bottom: 70, width: RAIL - 28 },
  // The feet of a figure are a little above its lower edge.
  guest: { alignSelf: 'flex-end', marginRight: 16, zIndex: 1 },
});
