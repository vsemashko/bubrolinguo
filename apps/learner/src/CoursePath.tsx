import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { copy } from './copy';
import { Greeting, type Presenter } from './mascots/Mascot';
import type { SourceLanguage } from '@bubrolinguo/content-contracts';

type Props = {
  language: SourceLanguage;
  presenter: Presenter;
  completed: boolean;
  busy: boolean;
  pendingKind?: 'lesson' | 'words' | 'assessment';
  onLesson: () => void;
  onResume: () => void;
};

export function CoursePath({
  language,
  presenter,
  completed,
  busy,
  pendingKind,
  onLesson,
  onResume,
}: Props) {
  const t = copy[language];
  const [expanded, setExpanded] = useState(false);
  const wordSessionPending = pendingKind === 'words';
  const action =
    pendingKind && !wordSessionPending ? t.continue : completed ? t.reviewLesson : t.start;
  return (
    <>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t.courseOverview}
        accessibilityState={{ expanded }}
        aria-expanded={expanded}
        onPress={() => setExpanded(!expanded)}
        style={({ pressed }) => [s.unitBanner, pressed && s.bannerPressed]}
      >
        <View style={s.unitText}>
          <Text style={s.unitLabel}>{t.sectionLabel}</Text>
          <Text style={s.unitTitle}>{t.next}</Text>
        </View>
        <Ionicons
          accessible={false}
          aria-hidden
          name={expanded ? 'chevron-up' : 'chevron-down'}
          size={24}
          color="#fff"
        />
      </Pressable>
      {expanded ? (
        <View style={s.overview}>
          <Text style={s.overviewTitle}>{t.courseOverview}</Text>
          <View style={s.overviewRow}>
            <Ionicons accessible={false} aria-hidden name="location" size={20} color="#397d50" />
            <View style={s.overviewText}>
              <Text style={s.overviewCurrent}>{t.unit}</Text>
              <Text style={[s.caption, s.overviewCaption]}>{t.sampleUnit}</Text>
            </View>
          </View>
          <View style={s.overviewRow}>
            <Ionicons accessible={false} aria-hidden name="lock-closed" size={18} color="#a0aaa0" />
            <View style={s.overviewText}>
              <Text style={s.overviewCurrent}>A2 · B1 · B2</Text>
              <Text style={[s.caption, s.overviewCaption]}>{t.planned}</Text>
            </View>
          </View>
        </View>
      ) : null}
      {wordSessionPending ? (
        <Pressable accessibilityRole="button" onPress={onResume} style={s.resumeStrip}>
          <Ionicons accessible={false} aria-hidden name="layers" size={25} color="#b5822c" />
          <View style={s.overviewText}>
            <Text style={s.overviewCurrent}>{t.resumeWords}</Text>
            <Text style={[s.caption, s.overviewCaption]}>{t.saved}</Text>
          </View>
          <Ionicons
            accessible={false}
            aria-hidden
            name="chevron-forward"
            size={21}
            color="#6f816b"
          />
        </Pressable>
      ) : null}
      <View style={s.path}>
        <View style={s.welcome}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={wordSessionPending ? t.first : `${action}: ${t.first}`}
            accessibilityHint={wordSessionPending ? t.resumeWords : t.lessonDetail}
            disabled={busy || wordSessionPending}
            style={({ pressed }) => [s.step, pressed && s.nodePressed]}
            onPress={onLesson}
          >
            {!wordSessionPending && <Text style={s.actionLabel}>{action}</Text>}
            <View style={[s.nodeRing, wordSessionPending && s.inactiveRing]}>
              <View style={[s.lessonNode, wordSessionPending && s.lockedNode]}>
                <Ionicons
                  accessible={false}
                  aria-hidden
                  name={
                    wordSessionPending
                      ? 'lock-closed'
                      : pendingKind
                        ? 'play'
                        : completed
                          ? 'checkmark'
                          : 'star'
                  }
                  size={30}
                  color={wordSessionPending ? '#a4afa1' : '#fff'}
                />
              </View>
            </View>
            <Text style={s.lessonTitle}>{t.first}</Text>
            <Text style={s.caption}>
              {pendingKind && !wordSessionPending ? t.saved : t.lessonDetail}
            </Text>
          </Pressable>
          <Greeting key={presenter.id} presenter={presenter} language={language} />
        </View>
        <View style={s.connector} />
        <View style={[s.step, s.secondStep]}>
          <Pressable
            disabled
            accessibilityRole="button"
            accessibilityLabel={`${t.next}. ${t.planned}`}
            style={[s.lessonNode, s.lockedNode]}
          >
            <Ionicons accessible={false} aria-hidden name="lock-closed" size={25} color="#a6b19f" />
          </Pressable>
          <Text style={s.lockedTitle}>{t.next}</Text>
          <Text style={s.caption}>{t.planned}</Text>
        </View>
        <View style={[s.connector, s.returnConnector]} />
        <View style={[s.step, s.thirdStep]}>
          <Pressable
            disabled
            accessibilityRole="button"
            accessibilityLabel={`A2–B2. ${t.planned}`}
            style={[s.lessonNode, s.lockedNode]}
          >
            <Ionicons accessible={false} aria-hidden name="flag" size={26} color="#a6b19f" />
          </Pressable>
          <Text style={s.lockedTitle}>A2–B2</Text>
          <Text style={s.caption}>{t.planned}</Text>
        </View>
      </View>
    </>
  );
}

const s = StyleSheet.create({
  unitBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#39794b',
    borderRadius: 15,
    borderBottomWidth: 4,
    borderBottomColor: '#2e6843',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  bannerPressed: { borderBottomWidth: 2, marginTop: 2 },
  unitText: { flex: 1, minWidth: 0, gap: 2 },
  unitLabel: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.7,
    textTransform: 'uppercase',
  },
  unitTitle: { color: '#fff', fontSize: 23, lineHeight: 29, fontWeight: '800' },
  overview: {
    borderWidth: 2,
    borderColor: '#e0e7da',
    borderRadius: 16,
    padding: 18,
    gap: 17,
    backgroundColor: '#fff',
  },
  overviewCaption: { textAlign: 'left' },
  overviewTitle: { color: '#35503b', fontWeight: '800', fontSize: 16 },
  overviewRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  overviewText: { flex: 1, minWidth: 0, gap: 4 },
  overviewCurrent: { color: '#466047', fontSize: 15, fontWeight: '700' },
  resumeStrip: {
    borderWidth: 2,
    borderColor: '#e4e5d1',
    borderRadius: 15,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#fffdf2',
  },
  path: {
    maxWidth: 340,
    width: '100%',
    alignSelf: 'center',
    paddingTop: 4,
    paddingBottom: 8,
    gap: 4,
  },
  welcome: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  step: { width: 172, maxWidth: '56%', alignItems: 'center', alignSelf: 'center', gap: 4 },
  connector: {
    width: 4,
    height: 14,
    borderRadius: 2,
    backgroundColor: '#dce4d7',
    alignSelf: 'center',
    transform: [{ translateX: -14 }, { rotate: '-35deg' }],
  },
  returnConnector: { transform: [{ translateX: 10 }, { rotate: '30deg' }] },
  secondStep: { transform: [{ translateX: 40 }] },
  thirdStep: { transform: [{ translateX: -20 }] },
  actionLabel: {
    color: '#35492e',
    backgroundColor: '#f5d485',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 10,
    fontSize: 13,
    lineHeight: 19,
    fontWeight: '800',
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  nodeRing: {
    borderWidth: 3,
    borderColor: '#f5d485',
    borderRadius: 47,
    padding: 3,
  },
  inactiveRing: { borderColor: '#e5e9df' },
  lessonNode: {
    width: 60,
    height: 58,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#347854',
    borderBottomWidth: 5,
    borderBottomColor: '#23573b',
  },
  nodePressed: { transform: [{ translateY: 2 }] },
  lockedNode: { backgroundColor: '#e7ece0', borderBottomColor: '#c9d2c0' },
  lessonTitle: {
    color: '#3c553f',
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '800',
    textAlign: 'center',
  },
  lockedTitle: {
    color: '#65735f',
    fontSize: 15,
    lineHeight: 21,
    fontWeight: '700',
    textAlign: 'center',
  },
  caption: { color: '#65735f', fontSize: 12, lineHeight: 18, textAlign: 'center' },
});
