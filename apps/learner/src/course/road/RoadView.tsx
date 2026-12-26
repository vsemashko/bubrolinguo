import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Platform, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { s } from '../../concert/design';
import type { Profile } from '../../concert/engine';
import { focus, useKeys } from '../../concert/keys';
import { actors, bi, local, type Label, type Lang, type Lesson } from '../../concert/schema';
import { Key, Pill } from '../../ui/Key';
import { web } from '../../ui/motion';
import { c } from '../../ui/paint';
import { Text } from '../../ui/Text';
import { useWide } from '../../ui/Theme';
import { Alive } from './Alive';
import { Aside } from './Aside';
import { atlas, type roadPage } from '../atlas.ts';
import { callState, opensAt, path, type Topic } from '../course';
import { Atlas } from './Atlas';
import { End, groundOf, Woods } from './End';
import { Gate } from './Gate';
import { Guide } from './Guide';
import { flat, Land, type Reach } from './Land';
import { Incoming } from './Calling';
import type { PracticeSummary } from '../library';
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
import { Stretch, type Places } from './Stretch';
import { RAIL } from '../Tabs';
import { Today } from './Today';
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
  page,
  onSelect,
  profile,
  next,
  canOpen,
  recall,
  practice,
  clips,
  onOpen,
  onConcert,
  reduced,
}: {
  topics: Topic[];
  page: ReturnType<typeof roadPage>;
  onSelect: (id: string) => void;
  profile: Profile;
  next?: Lesson;
  canOpen: (l: Lesson) => boolean;
  /** Ten expressions from memory, a week after a topic. */
  recall?: Lesson;
  /** What can be practised beside the road. */
  practice?: PracticeSummary;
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
  const available = window - (wide ? RAIL : 0);
  const free = available - (roomy ? SIDE : 0);
  const width = Math.min(600, free - 32);
  const reach = useMemo((): Reach => {
    const left = (free - width) / 2;
    // The edge of the page on the right.
    const edge = available - left;
    const behind: Strip = [edge - SIDE + 30, edge - 30];
    return {
      left,
      width: available,
      strips: [[-left, 0], [width, width + left], ...(roomy ? [behind] : [])],
    };
  }, [free, width, available, roomy]);
  const [now] = useState(() => new Date());
  const winter = isWinter(now.getMonth());
  const { sections, unit: initial, n, current, following } = page;
  const [visibleUnit, setVisibleUnit] = useState(n);
  const unit = sections[visibleUnit].unit;
  const offsets = useRef<number[]>([]);
  const selected = useRef<View>(null);
  const here = sections.find((section) => section.unit === current);
  const due = practice?.counts.due ?? 0;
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
  // Only a call at a module boundary needs a separate card.
  const incoming =
    here && begin?.call && !sections.some((s) => s.unit === begin.unit) ? begin.unit : undefined;

  /** The learner comes back from a lesson of the road and has done it. The newest one is the first. */
  const [fresh] = useState(() => {
    const [id] = completed;
    const more = seen !== undefined && completed.length > seen;
    return Platform.OS === 'web' && more && lessons.some((l) => l.id === id) ? id : undefined;
  });
  useEffect(() => {
    seen = completed.length;
  }, [completed.length]);

  const { show, keep } = useOpening(
    scroller,
    (at, height, opens) => {
      const goal = at(target);
      const house = at(places.home);
      if (opens && initial !== current) return Math.max(0, (at(selected)?.y ?? 0) - ON_ROOF);
      if (!here || !goal || (opens && recall && !next)) return 0;
      // The last call has just begun to ring. The road after it can wait.
      const ringing = opens && !next && begin?.call && at(places.call);
      if (ringing) return Math.max(0, ringing.y - 14);
      if (!next || !house) return closing(goal, height);
      /** Where something begins, with the air above it. */
      const top = (place: typeof end, air: number) => {
        const found = at(place);
        return found && found.y - air;
      };
      /** Where the road of this unit begins. */
      const door = house.y + house.height;
      const { stones, stands } = wayOf(current, here.place, width, next.id);
      const now = current.lessons.findIndex((l) => l.id === next.id);
      const waiting = stands[bendOf(now)];
      const stone = goal.y + goal.height / 2;
      if (now === 0 && stone + 76 <= height) return 0;
      return opening(
        stone,
        [
          // A phone on its side has no room for more than the stone and its label.
          stone - 118,
          door + waiting.y - waiting.high - 14,
          house.y - ON_ROOF,
          opens ? top(places.fresh, 12) : undefined,
        ],
        height,
        {
          call: opens && begin?.call ? (top(places.fresh, 12) ?? top(places.call, 14)) : undefined,
          before: [
            { seen: house.y - ON_ROOF, gone: door + 12 },
            // With its lip and its tick a stone goes from 42 above its middle to 37 below it.
            ...stones.slice(0, now).map(({ y }) => {
              const middle = door + y;
              return { seen: middle - 42, gone: middle + 37 };
            }),
          ],
        }
      );
    },
    initial.id + '/' + next?.id
  );
  const side = useSide(target, next?.id, scroller);
  const back = () => {
    if (!here) onSelect(current.id);
    else if (Platform.OS === 'web') show(!reduced && unit === current);
    else visit(current.id);
  };
  function visit(id: string) {
    setMap(false);
    const index = sections.findIndex((section) => section.unit.id === id);
    const y = offsets.current[index];
    if (y === undefined) onSelect(id);
    else {
      setVisibleUnit(index);
      scroller.current?.scrollTo({ y: Math.max(0, y - ON_ROOF), animated: false });
    }
  }
  /**
   * After the current lesson, and after a call, the page opens at the next lesson. After another one
   * it stays where it was.
   */
  function open(l: Lesson) {
    if (l.id === next?.id || (begin?.call && l.id === begin.unit.call?.id)) onSelect(current.id);
    else keep();
    onOpen(l);
  }

  /** What lies over the road: the whole course, and on top of it what one unit is about. */
  const [map, setMap] = useState(false);
  const [guide, setGuide] = useState<string>();
  const visible = map || !!guide;
  const parts = useMemo(
    () => (visible ? atlas(topics, { completed, next: next?.id }, canOpen) : []),
    [visible, topics, completed, next?.id, canOpen]
  );
  const showMap = () => setMap(true);
  const shown =
    guide &&
    parts
      .flatMap((part) => part.topics)
      .flatMap((topic) => topic.units.map((unit) => ({ topic, unit })))
      .find(({ unit }) => unit.id === guide);
  const busy = [hostOf(unit)];
  if (incoming) busy.push(hostOf(incoming));
  if (next && unit === current) busy.push(waitingFor(next, hostOf(unit)));
  const best = recall ?? practice?.best;
  const wayOn = best && { label: wayTo(best, due, lang), open: () => open(best) };
  const mistakes = practice?.sets[0];
  /** Somebody stands on the card, if it is high enough there. */
  const guest = roomy ? 132 : height > 660 ? 104 : 0;

  // As in a lesson, Enter leads on.
  useKeys((key) => {
    const go = unit !== current ? back : next ? () => open(next) : wayOn?.open;
    if (key !== 'Enter' || focus() !== 'none' || !go) return false;
    go();
    return true;
  });

  // Moving the header to a new unit should not redraw the rest of the module.
  const street = useMemo(
    () =>
      sections.map(({ unit, place, behind }, i) => (
        <View
          key={unit.id}
          ref={unit === initial ? selected : undefined}
          style={i === 0 ? ui.street : ui.flat}
          onLayout={({ nativeEvent: { layout } }) => {
            offsets.current[i] = layout.y;
            if (Platform.OS !== 'web' && unit === initial && i > 0) {
              scroller.current?.scrollTo({ y: Math.max(0, layout.y - ON_ROOF), animated: false });
            }
          }}
        >
          <Stretch
            {...{
              unit,
              place,
              profile,
              next,
              fresh,
              canOpen,
              width,
              reach,
              wide,
              places,
              now,
              reduced,
              behind,
              scroller,
            }}
            n={i}
            first={i === 0}
            initial={unit === initial}
            ringing={!!begin?.call && begin.unit === unit}
            onOpen={open}
            onGuide={() => setGuide(unit.id)}
          />
        </View>
      )),
    [
      page,
      profile,
      next,
      fresh,
      canOpen,
      width,
      reach,
      wide,
      now,
      reduced,
      onOpen,
      onSelect,
      begin?.unit,
      begin?.call,
    ]
  );

  /** The hills under the building site. It stands on the second one. */
  const last = useMemo(
    () => [
      { x: width / 2, y: 30, fall: 20 },
      { x: width / 2, y: groundOf(available) - 134, fall: 14 },
    ],
    [width, available]
  );
  const rest = useMemo(() => [{ x: width / 2, y: 20, fall: 16 }], [width]);
  return (
    <View style={s.body}>
      <View style={[ui.head, { width, marginLeft: reach.left }]}>
        <Gate
          {...{ page, completed, lang, winter }}
          n={visibleUnit}
          onAtlas={showMap}
          side={
            side ??
            (unit === current ? undefined : page.sections[visibleUnit].behind ? 'down' : 'up')
          }
          onBack={back}
          onGuide={() => setGuide(unit.id)}
        />
      </View>
      <View style={s.body}>
        <ScrollView
          ref={scroller}
          scrollEventThrottle={32}
          onScroll={({ nativeEvent: { contentOffset, layoutMeasurement } }) => {
            const focus = contentOffset.y + layoutMeasurement.height * 0.28;
            const index = offsets.current.findLastIndex((y) => y <= focus);
            if (index >= 0 && index !== visibleUnit) setVisibleUnit(index);
          }}
          style={[s.body, ui.scroller]}
          contentContainerStyle={[ui.page, roomy && { paddingRight: SIDE + 16 }]}
        >
          <View style={{ width }}>
            {winter && reduced === false ? <Weather reach={reach} /> : null}
            {recall && !next && here ? (
              <Aside
                lesson={recall}
                tag={tr('Проверка памяти', 'Memory check')}
                action={wayTo(recall, 0, lang)}
                wayOn
                lang={lang}
                onOpen={() => open(recall)}
              />
            ) : null}
            {incoming?.call ? (
              <View ref={places.call}>
                <Incoming
                  lesson={incoming.call}
                  held={callState(incoming, profile) === 'begun'}
                  {...{ lang, wide, reduced }}
                  onOpen={open}
                />
              </View>
            ) : null}
            {street}
            {following ? null : (
              <View style={[ui.flat, ui.last]}>
                <Land {...{ reach, winter }} column={width} top={90} bottom={-100} hills={last} />
                <View ref={end}>
                  <End
                    {...{ reach, width, lang, winter, reduced }}
                    number={topics.length + 1}
                    place={sections[sections.length - 1].place + 1}
                    walked={!next}
                    next={next ? undefined : wayOn}
                  />
                </View>
              </View>
            )}
            <View style={[ui.flat, { paddingBottom: wide ? 150 : 100 }]}>
              <Land {...{ reach, winter }} column={width} top={0} bottom={0} hills={rest} />
              <Woods {...{ reach, winter, wide }} />
              <View style={ui.rest}>
                {following ? (
                  <Key tone="main" style={ui.next} onPress={() => onSelect(following.id)}>
                    <Text style={[s.name, s.body, ui.onMain]}>
                      {tr('Модуль ', 'Module ') + (page.module + 1)}
                    </Text>
                    <Ionicons accessible={false} name="arrow-forward" size={24} color={c.mainInk} />
                  </Key>
                ) : null}
                <Pill
                  icon="map-outline"
                  label={tr('Модули курса', 'Course modules')}
                  onPress={showMap}
                  color={c.main}
                />
                <Pill
                  icon="musical-notes-outline"
                  label={tr(
                    'Тихий концерт: все типы заданий',
                    'Cichy concert: every exercise type'
                  )}
                  color={c.trail}
                  onPress={onConcert}
                />
              </View>
            </View>
          </View>
        </ScrollView>
        {wide ? (
          <View style={roomy ? ui.side : ui.rail}>
            <Today
              lang={lang}
              done={done}
              total={lessons.length}
              due={due}
              mistakes={mistakes?.count ?? 0}
              small={!roomy}
              onRoad={back}
              onAtlas={showMap}
              onWords={() => practice && open(practice.wordSet)}
              onMistakes={() => mistakes && open(mistakes.lesson)}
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
            selected={unit.id}
            onSelect={visit}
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
              if (shown.unit.unit && shown.unit.id !== unit.id) onSelect(shown.unit.id);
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
  head: { marginTop: 10, marginBottom: 4, zIndex: 2 },
  street: { paddingTop: 64, ...flat },
  rest: { gap: 6, alignItems: 'center', paddingBottom: 40 },
  next: {
    width: '100%',
    maxWidth: 420,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  onMain: { color: c.mainInk },
  side: { position: 'absolute', top: 0, right: 24, width: SIDE - 48 },
  // Under the tabs, above the language and the theme. Nothing else needs that room.
  rail: { position: 'absolute', left: 13 - RAIL, bottom: 70, width: RAIL - 28 },
  // The feet of a figure are a little above its lower edge.
  guest: { alignSelf: 'flex-end', marginRight: 16, zIndex: 1 },
});
