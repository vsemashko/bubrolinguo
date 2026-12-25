import React, { useRef, useState } from 'react';
import {
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import type { SourceLanguage } from '@bubrolinguo/content-contracts';
import { copy } from '../copy';
import { takeCount } from '../reaction-takes';
import { Artwork } from './Artwork';
import type { MascotId } from './assignment';
import { cast, type Act } from './cast';
import type { Eyes } from './motion';
import {
  endsAt,
  friendsOf,
  onEnd,
  onNews,
  opening,
  stays,
  type Cue,
  type Doing,
  type Mood,
} from './show';
import { lastSpot } from './spot';

export type Presenter = {
  id: MascotId;
  reduced: boolean | undefined;
};
/** In pixels, or as high as the parent. */
type Size = number | 'fill';
const whole = { width: '100%', height: '100%' } as const;

/** One non-blocking illustration. Feedback text and buttons live outside it. */
export function Mascot({
  presenter,
  reaction,
  take = 0,
  replay = 0,
  size = 72,
  eyes,
  until,
  deep,
  stays,
  onEnd,
}: {
  presenter: Presenter;
  reaction: Act;
  take?: number;
  replay?: number;
  size?: Size;
  eyes?: Eyes;
  until?: number;
  deep?: boolean;
  stays?: (rounds: number, since: number) => boolean;
  onEnd?: () => void;
}) {
  const { id, reduced } = presenter;
  const fills = size === 'fill';
  // Vector drawings stretch by themselves. The sheets of a phone need a number.
  const [height, setHeight] = useState(0);
  return (
    <View
      testID={'mascot-' + id + '-' + reaction}
      aria-hidden
      importantForAccessibility="no-hide-descendants"
      onLayout={
        fills && Platform.OS !== 'web'
          ? ({ nativeEvent }) => setHeight(nativeEvent.layout.height)
          : undefined
      }
      style={[fills ? whole : { width: size, height: size, overflow: 'hidden' }, s.still]}
    >
      <Artwork
        key={[id, reaction, take, replay, reduced].join('-')}
        id={id}
        reaction={reaction}
        take={take}
        size={fills ? height || undefined : size}
        reduced={reduced}
        eyes={eyes}
        turn={replay}
        until={until}
        deep={deep}
        stays={stays}
        onEnd={onEnd}
      />
    </View>
  );
}

/** Nobody has touched anything for this long: time for a nap. */
const NAP = 45_000;

/**
 * A character that lives beside the exercise. It does what the exercise is about, speaks with the
 * voice, reacts to answers and plays its own scenes in between. A tap makes it greet you.
 */
export function Performer({
  presenter,
  size = 96,
  talking = false,
  doing,
  busy,
  cue,
  start = 0,
  onPoke,
}: {
  presenter: Presenter;
  size?: Size;
  talking?: boolean;
  /** What it does while the learner thinks. */
  doing?: Doing;
  /** What it does for as long as this is set, such as listening to the learner. */
  busy?: Doing | Mood;
  cue?: Cue;
  /** Where in its round the character begins. */
  start?: number;
  /** Without it the character does not take taps, so a bubble around it can. */
  onPoke?: () => void;
}) {
  const [show, setShow] = useState(() => opening(start, doing));
  const [came] = useState(() => performance.now());
  const [pokes, setPokes] = useState(0);
  const eyes = useRef({ x: 0, y: 0 });
  const current = onNews(show, { talking, busy, cue, pokes });
  if (current !== show) setShow(current);
  const figure = (
    <Mascot
      presenter={presenter}
      reaction={current.act}
      take={current.n % takeCount}
      replay={current.n}
      size={size}
      eyes={eyes}
      until={endsAt(current)}
      deep={current.deep}
      stays={(rounds, since) => stays(current, rounds, (lastSpot()?.at ?? 0) > since)}
      onEnd={() => {
        const asleep = performance.now() - Math.max(came, lastSpot()?.at ?? 0) > NAP;
        setShow((s) => onEnd(s, { doing, asleep }));
      }}
    />
  );
  if (!onPoke) return figure;
  return (
    <Pressable
      accessible={false}
      aria-hidden
      tabIndex={-1}
      style={size === 'fill' && whole}
      onPress={() => {
        setPokes(pokes + 1);
        onPoke();
      }}
    >
      {figure}
    </Pressable>
  );
}

export function Greeting({
  presenter,
  language,
}: {
  presenter: Presenter;
  language: SourceLanguage;
}) {
  const t = copy[language];
  const { width } = useWindowDimensions();
  const size = Math.min(128, Math.floor(width * 0.35));
  const [replay, setReplay] = useState(0);
  const actor = cast[presenter.id];
  const active = presenter.reduced === false;
  const label = actor.name + ', ' + actor.greeting;
  return (
    <View style={s.character}>
      <Pressable
        accessibilityRole={active ? 'button' : 'image'}
        accessibilityLabel={active ? label + ' ' + t.replayGreeting : label}
        disabled={!active}
        onPress={() => setReplay((n) => n + 1)}
        style={s.replay}
      >
        <Text style={s.greeting}>{actor.greeting}</Text>
        <Mascot
          presenter={presenter}
          reaction="welcome"
          size={size}
          replay={replay}
          take={replay % takeCount}
        />
      </Pressable>
    </View>
  );
}

export function ActivityMascot({ presenter }: { presenter: Presenter }) {
  return (
    <View style={[s.badge, { backgroundColor: cast[presenter.id].color }]}>
      <Mascot presenter={presenter} reaction="idle" size={68} />
    </View>
  );
}

/** Keep the same character alongside the prompt as the learner checks an answer. */
export function ExercisePrompt({
  presenter,
  prompt,
  reaction,
  take,
}: {
  presenter: Presenter;
  prompt: string;
  reaction: 'signature' | 'correct' | 'try_again';
  take?: number;
}) {
  const { width, fontScale } = useWindowDimensions();
  const stacked = fontScale > 1.3 || (width < 520 && prompt.length > 52);
  const size = Math.min(108, Math.floor(width * 0.25));
  return (
    <View style={[s.promptRow, stacked && s.stack]}>
      <Mascot presenter={presenter} reaction={reaction} take={take} size={size} />
      <View style={[s.bubble, stacked ? s.full : s.inline]}>
        <View style={[s.tail, stacked && s.topTail]} />
        <Text style={s.prompt}>{prompt}</Text>
      </View>
    </View>
  );
}

export function WelcomeStrip() {
  return (
    <View style={s.strip}>
      <Image
        source={require('../../../../assets/mascots/pocket-pals/studio/learner/cast/lineup.png')}
        style={{ width: '100%', height: '100%' }}
        resizeMode="contain"
        accessible={false}
        aria-hidden
      />
    </View>
  );
}

export function Celebration({
  presenter,
  language,
  take,
}: {
  presenter: Presenter;
  language: SourceLanguage;
  take?: number;
}) {
  const [replay, setReplay] = useState(0);
  const { height, width } = useWindowDimensions();
  const size = Math.floor(Math.min(164, height * 0.215, width * 0.42));
  const cue: Cue = { act: 'lesson_complete', id: 'done' + replay };
  const [left, right] = friendsOf(presenter.id).map((id, i) => (
    <Performer
      key={id}
      presenter={{ id, reduced: presenter.reduced }}
      size={Math.floor(size * 0.64)}
      cue={cue}
      start={i + 1}
    />
  ));
  const active = presenter.reduced === false;
  const actor = cast[presenter.id];
  return (
    <Pressable
      accessibilityRole={active ? 'button' : 'image'}
      accessibilityLabel={
        active ? actor.name + ', ' + copy[language].replayCelebration : actor.name
      }
      disabled={!active}
      onPress={() => setReplay((n) => n + 1)}
      style={s.party}
    >
      {left}
      <View style={[s.celebration, { backgroundColor: actor.color }]}>
        <Performer key={take} {...{ presenter, size, cue }} />
        {active && (
          <View style={s.replayMark}>
            <Ionicons name="refresh" color="#35664a" size={18} accessible={false} aria-hidden />
          </View>
        )}
      </View>
      {right}
    </Pressable>
  );
}

const s = StyleSheet.create({
  still: { pointerEvents: 'none' },
  strip: { width: '100%', aspectRatio: 1400 / 260, alignSelf: 'center' },
  party: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'center' },
  celebration: { borderRadius: 120, padding: 5 },
  replayMark: {
    position: 'absolute',
    bottom: 3,
    right: 4,
    borderRadius: 22,
    padding: 6,
    borderColor: '#dce4d7',
    borderWidth: 1,
    backgroundColor: '#fff',
  },
  character: { maxWidth: '44%', alignItems: 'center' },
  replay: { alignItems: 'center', maxWidth: '100%' },
  greeting: { fontSize: 16, fontWeight: '800', color: '#294e3d', textAlign: 'center' },
  badge: { borderRadius: 20, padding: 2 },
  promptRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  stack: { flexDirection: 'column' },
  bubble: {
    minWidth: 0,
    padding: 12,
    borderWidth: 1.5,
    borderColor: '#dce4d7',
    backgroundColor: '#f6f9f3',
    borderRadius: 16,
  },
  inline: { flex: 1 },
  full: { width: '100%' },
  tail: {
    position: 'absolute',
    top: '50%',
    marginTop: -6,
    left: -7,
    width: 12,
    height: 12,
    transform: [{ rotate: '45deg' }],
    backgroundColor: '#f6f9f3',
    borderLeftWidth: 1.5,
    borderBottomWidth: 1.5,
    borderColor: '#dce4d7',
  },
  topTail: { left: '50%', marginLeft: -6, top: -1, transform: [{ rotate: '135deg' }] },
  prompt: { fontSize: 18, lineHeight: 25, fontWeight: '600', color: '#243f33' },
});
