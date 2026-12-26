import React, { useCallback, useMemo, useRef, type RefObject } from 'react';
import { StyleSheet, View } from 'react-native';
import { town } from '../../../../../assets/scenery/town.mjs';
import { pool } from '../../../../../assets/scenery/land.mjs';
import { progress, type Profile } from '../../concert/engine';
import { actors, local, type Lesson } from '../../concert/schema';
import { late, web } from '../../ui/motion';
import { Aside } from './Aside';
import { Thing, Verge, Waiting } from './Beside';
import { Incoming } from './Calling';
import { callState, finished, isWhole, type Unit } from '../course';
import { Drawn } from './Drawn';
import { Home, homeHeight } from './Home';
import { flat, Land, type Reach } from './Land';
import {
  actionOf,
  bendOf,
  grass,
  hostOf,
  isWinter,
  laneAt,
  lightAt,
  look,
  margins,
  ROAD,
  stateOf,
  tailWay,
  thingsFor,
  waitingFor,
  wayOf,
  type Side,
  type Stand,
  type Way,
} from './road.ts';
import { Lane, LANE, RoadLine } from './RoadLine';
import { Stone } from './Stone';
import { useNear } from '../onstage';
import type { Scroller } from './scrolling';

/** What the page has to find when it opens. */
export type Places = Record<'stone' | 'home' | 'call' | 'fresh', RefObject<View | null>>;
/** After a lesson its stone is stamped first, and then the way to the next one opens. */
const LATE = 760;
/** The hill of a house begins behind it. */
const HILL = 86;
const HILLTOP = 44;
const UNDER = HILL + HILLTOP + 40;
/** One unit: a house, the road with its stones, and what stands beside it. */
export function Stretch({
  unit,
  scroller,
  initial,
  first,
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
  ringing,
  behind,
  now,
  reduced,
  onOpen,
  onGuide,
}: {
  unit: Unit;
  scroller: Scroller;
  initial: boolean;
  first: boolean;
  /** Its number in the module. */
  n: number;
  /** Its place on the whole road. */
  place: number;
  profile: Profile;
  next?: Lesson;
  /** The lesson that has just been done. */
  fresh?: string;
  canOpen: (l: Lesson) => boolean;
  width: number;
  reach: Reach;
  wide: boolean;
  places: Places;
  /** The call of this unit is the one that has just begun to ring. */
  ringing: boolean;
  /** The learner has gone on from here, perhaps without a lesson that had to wait. */
  behind: boolean;
  now: Date;
  reduced?: boolean;
  onOpen: (l: Lesson) => void;
  /** What the unit is about. */
  onGuide: () => void;
}) {
  const { lang, completed, sessions, stats } = profile;
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  const { lessons, call, extra } = unit;
  const host = hostOf(unit);
  const current = lessons.findIndex((l) => l.id === next?.id);
  const section = useRef<View>(null);
  const near = useNear(section, scroller, initial || ringing);
  // Keep the current lesson and call measurable for the return shortcut.
  const draw = near || current >= 0 || ringing;
  const whole = isWhole(unit, profile);
  const done = finished(unit, profile).length;
  const state = whole ? 'done' : current >= 0 || done ? 'now' : 'ahead';
  const beside = !!(call || extra);
  const id = next?.id;
  const way = useMemo(() => wayOf(unit, place, width, id, !draw), [unit, place, width, id, draw]);
  const spots = useMemo(
    () => (draw ? grass(way, width, current) : []),
    [way, width, current, draw]
  );
  /** What stands beside the column: along the road, and along the way to the next house. */
  const [beyond, after] = useMemo(() => {
    const row = place * 4;
    return [margins(way.stands, reach.strips, row), margins([{ y: 0 }], reach.strips, row + 3)];
  }, [way, reach, place]);
  /** The house stands on a hill, and so does everything beside the road. */
  const hills = useMemo(
    () => [
      { x: width / 2, y: HILLTOP, side: way.stones[0].side, fall: 20 },
      ...way.stands.map(({ x, y, side }) => ({
        x,
        y: homeHeight(wide) - HILL + y - 8,
        side: -side as Side,
      })),
    ],
    [way, width, wide]
  );
  const side = way.stones.at(-1)!.side;
  const lane = laneAt(width, side);
  const tail = useMemo(() => tailWay(width, side), [width, side]);
  const winter = isWinter(now.getMonth());
  const things = thingsFor(place, now.getMonth());
  const title = local(unit.title, lang);
  const sky = useCallback(
    (scope: string) => town(scope, reach.width, { winter }),
    [reach.width, winter]
  );
  const states = draw
    ? lessons.map((l) => stateOf(l.id, { completed, next: next?.id }, canOpen(l)))
    : [];

  function stone(l: Lesson, i: number) {
    const session = sessions[l.id];
    const { value, total } = session ? progress(session) : { value: 0, total: 1 };
    const its = states[i];
    return (
      <Stone
        key={l.id}
        at={way.stones[i]}
        lesson={l}
        last={i === lessons.length - 1}
        state={its}
        action={local(actionOf(its, session), lang)}
        lang={lang}
        share={session && !session.preview ? value / total : 0}
        place={its === 'now' ? places.stone : l.id === fresh ? places.fresh : undefined}
        fresh={l.id === fresh}
        onOpen={() => onOpen(l)}
      />
    );
  }

  /** A character waits in the bend of the current stone, and in the others stands something. */
  function bend(at: Stand, i: number) {
    if (current < 0 || i !== bendOf(current))
      return <Thing key={i} name={things[i % things.length]} at={at} now={now} />;
    const id = actors[waitingFor(next!, host)];
    const { doing } = look(next!.kind);
    return <Waiting key={i} {...{ id, doing, at, reduced }} glad={!!fresh} />;
  }

  const about = callState(unit, profile);
  /** A call that was not answered goes on waiting, but it does not ring for ever. */
  const calls = !!call && (ringing || about === 'begun');
  function calling(l: Lesson) {
    const [tag, action] = {
      rings: [tr('Видеозвонок', 'Video call'), tr('Ответить', 'Answer')],
      begun: [tr('На линии', 'On hold'), tr('Вернуться', 'Go back')],
      done: [tr('Можно ещё раз', 'Call again'), tr('Позвонить', 'Call')],
      later: [tr('После раздела', 'After the unit'), tr('Ответить', 'Answer')],
    }[about];
    const open = () => onOpen(l);
    if (calls)
      return (
        <View ref={ringing ? places.call : undefined}>
          <Incoming lesson={l} held={about === 'begun'} {...{ lang, wide, reduced, onOpen }} />
        </View>
      );
    return (
      <Aside
        {...{ lesson: l, tag, action, lang }}
        far={!draw}
        done={about === 'done'}
        short={about === 'later' || about === 'done'}
        onOpen={open}
      />
    );
  }

  return (
    <View style={flat} ref={section}>
      {first && draw ? (
        <View pointerEvents="none" style={[ui.sky, { left: -reach.left }]}>
          <Drawn art={sky} width={reach.width} height={170} />
        </View>
      ) : null}
      {draw ? (
        <Land
          {...{ reach, winter, hills }}
          column={width}
          host={actors[host]}
          top={HILL}
          bottom={-UNDER}
        />
      ) : null}
      <View
        ref={current >= 0 ? places.home : undefined}
        style={[ui.home, { height: homeHeight(wide) }]}
      >
        {draw ? (
          <Home
            host={actors[host]}
            tag={tr('Раздел ', 'Unit ') + (n + 1)}
            doneLabel={tr('пройден', 'done')}
            title={title}
            goal={local(unit.goal, lang)}
            {...{ state, width, wide, winter, reduced }}
            about={tr('О разделе', 'About it')}
            onPress={onGuide}
          />
        ) : null}
      </View>
      <View
        style={[
          ui.way,
          {
            height: way.height,
            marginLeft: -reach.left,
            marginRight: reach.left + width - reach.width,
            paddingLeft: reach.left,
          },
          !!fresh && late(LATE),
        ]}
      >
        {draw ? (
          <View style={{ width, height: way.height }}>
            {current < 0 ? null : <Pool {...{ way, width }} now={current} />}
            <RoadLine
              line={way.line}
              width={width}
              walked={behind ? way.line.length - 1 : current + 1}
            />
            <Verge {...{ spots, far: beyond, width, winter }} turn={place} height={way.height} />
            {way.stands.map(bend)}
            {lessons.map(stone)}
          </View>
        ) : null}
      </View>
      {beside ? (
        <>
          <View
            style={[
              ui.beside,
              side > 0 ? { paddingRight: width - lane + BESIDE } : { paddingLeft: lane + BESIDE },
              // Two small cards stand side by side where there is room for it.
              wide && !calls && ui.pair,
            ]}
          >
            {draw ? (
              <View style={[ui.lane, { left: lane - LANE / 2 }]}>
                <Lane walked={behind} />
              </View>
            ) : null}
            {call ? calling(call) : null}
            {extra ? (
              <Aside
                lesson={extra}
                far={!draw}
                tag={tr('По желанию', 'Optional')}
                action={local(
                  actionOf(stats?.[extra.id] ? 'done' : 'now', sessions[extra.id]),
                  lang
                )}
                done={!!stats?.[extra.id]}
                short
                lang={lang}
                onOpen={() => onOpen(extra)}
              />
            ) : null}
          </View>
          <View style={{ height: tail[1].y }}>
            {draw ? (
              <>
                <RoadLine line={tail} width={width} walked={behind ? 1 : 0} />
                <Verge {...{ width, winter }} far={after} height={tail[1].y} />
              </>
            ) : null}
          </View>
        </>
      ) : null}
    </View>
  );
}

/** From the middle of the lane to the cards beside it. */
const BESIDE = ROAD / 2 + 14;

/** The current stone, and whoever waits there, stand in the light. */
function Pool({ way, now, width }: { way: Way; now: number; width: number }) {
  const art = useCallback(
    (scope: string) => pool(scope, lightAt(way, now, width)),
    [way, now, width]
  );
  return (
    <View style={ui.pool} pointerEvents="none">
      <Drawn art={art} width={width} height={1} />
    </View>
  );
}

const ui = StyleSheet.create({
  sky: { position: 'absolute', top: 0, height: 170, overflow: 'hidden', zIndex: -1 },
  home: { zIndex: 2 },
  // The browser does not draw a road that is out of sight. It goes from edge to edge of the page, so
  // that nothing beside the road is cut.
  way: web({ contentVisibility: 'auto' }),
  pool: { position: 'absolute', left: 0, top: 0 },
  // The road has already moved aside when it comes to the lane.
  beside: { gap: 10, marginTop: -28 },
  pair: { flexDirection: 'row' },
  lane: { position: 'absolute', top: 27, bottom: -1 },
});
