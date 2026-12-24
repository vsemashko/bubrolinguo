import React, { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import type { SourceLanguage } from '@bubrolinguo/content-contracts';
import { copy } from '../copy';
import { takeCount } from '../reaction-takes';
import { Artwork } from './Artwork';
import type { MascotId } from './assignment';
import { cast, type Reaction } from './cast';

export type Presenter = {
  id: MascotId;
  reduced: boolean | undefined;
};

/** One non-blocking illustration. Feedback text and buttons live outside it. */
export function Mascot({
  presenter,
  reaction,
  take = 0,
  replay = 0,
  size = 72,
}: {
  presenter: Presenter;
  reaction: Reaction;
  take?: number;
  replay?: number;
  size?: number;
}) {
  const { id, reduced } = presenter;
  return (
    <View
      testID={'mascot-' + id + '-' + reaction}
      aria-hidden
      importantForAccessibility="no-hide-descendants"
      style={{ width: size, height: size, overflow: 'hidden', pointerEvents: 'none' }}
    >
      <Artwork
        key={[id, reaction, take, replay, reduced].join('-')}
        id={id}
        reaction={reaction}
        take={take}
        size={size}
        reduced={reduced}
      />
    </View>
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
  const size = Math.floor(Math.min(164, height * 0.215, width * 0.44));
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
      style={[s.celebration, { backgroundColor: actor.color }]}
    >
      <Mascot
        presenter={presenter}
        size={size}
        reaction="lesson_complete"
        take={take}
        replay={replay}
      />
      {active && (
        <View style={s.replayMark}>
          <Ionicons name="refresh" color="#35664a" size={18} accessible={false} aria-hidden />
        </View>
      )}
    </Pressable>
  );
}

const s = StyleSheet.create({
  strip: { width: '100%', aspectRatio: 1400 / 260, alignSelf: 'center' },
  celebration: { alignSelf: 'center', borderRadius: 120, padding: 5 },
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
