import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { copy } from './copy';
import type { SourceLanguage } from '@bubrolinguo/content-contracts';

type Props = {
  language: SourceLanguage;
  completed: boolean;
  busy: boolean;
  pendingKind?: 'lesson' | 'words' | 'assessment';
  onLesson: () => void;
  onResume: () => void;
};

export function CoursePath({ language, completed, busy, pendingKind, onLesson, onResume }: Props) {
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
        <View style={[s.step, s.firstStep]}>
          <Text style={s.actionLabel}>{wordSessionPending ? t.first : action}</Text>
          <View style={[s.nodeRing, wordSessionPending && s.inactiveRing]}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`${action}: ${t.first}`}
              accessibilityHint={wordSessionPending ? t.resumeWords : t.lessonDetail}
              disabled={busy || wordSessionPending}
              style={({ pressed }) => [
                s.lessonNode,
                wordSessionPending && s.lockedNode,
                pressed && s.nodePressed,
              ]}
              onPress={onLesson}
            >
              <Ionicons
                accessible={false}
                aria-hidden
                name={
                  pendingKind && !wordSessionPending ? 'play' : completed ? 'checkmark' : 'star'
                }
                size={35}
                color={wordSessionPending ? '#a4afa1' : '#fff'}
              />
            </Pressable>
          </View>
          <Text style={s.lessonTitle}>{t.first}</Text>
          <Text style={s.caption}>
            {pendingKind && !wordSessionPending ? t.saved : t.lessonDetail}
          </Text>
        </View>
        <View style={[s.step, s.secondStep]}>
          <Pressable
            disabled
            accessibilityRole="button"
            accessibilityLabel={`${t.next}. ${t.planned}`}
            style={[s.lessonNode, s.lockedNode]}
          >
            <Ionicons accessible={false} aria-hidden name="lock-closed" size={29} color="#a6b19f" />
          </Pressable>
          <Text style={s.lockedTitle}>{t.next}</Text>
          <Text style={s.caption}>{t.planned}</Text>
        </View>
        <View style={[s.step, s.thirdStep]}>
          <Pressable
            disabled
            accessibilityRole="button"
            accessibilityLabel={`A2–B2. ${t.planned}`}
            style={[s.lessonNode, s.lockedNode]}
          >
            <Ionicons accessible={false} aria-hidden name="flag" size={30} color="#a6b19f" />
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
    gap: 18,
    backgroundColor: '#39794b',
    borderRadius: 15,
    borderBottomWidth: 5,
    borderBottomColor: '#2e6843',
    paddingHorizontal: 20,
    paddingVertical: 18,
  },
  bannerPressed: { borderBottomWidth: 3, marginTop: 2 },
  unitText: { flex: 1, minWidth: 0, gap: 5 },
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
    paddingTop: 13,
    paddingBottom: 8,
    gap: 26,
  },
  step: { width: 164, maxWidth: '58%', alignItems: 'center', alignSelf: 'center', gap: 7 },
  firstStep: { transform: [{ translateX: -34 }] },
  secondStep: { transform: [{ translateX: 46 }] },
  thirdStep: { transform: [{ translateX: -10 }] },
  actionLabel: {
    color: '#397c4f',
    backgroundColor: '#fff',
    borderWidth: 2,
    borderBottomWidth: 3,
    borderColor: '#e0e7d9',
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 12,
    fontSize: 13,
    lineHeight: 19,
    fontWeight: '800',
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  nodeRing: {
    borderWidth: 3,
    borderColor: '#a8ce8f',
    borderRadius: 47,
    padding: 5,
    marginVertical: 2,
  },
  inactiveRing: { borderColor: '#e5e9df' },
  lessonNode: {
    width: 76,
    height: 70,
    borderRadius: 38,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#579e5c',
    borderBottomWidth: 7,
    borderBottomColor: '#357347',
  },
  nodePressed: { transform: [{ translateY: 4 }], borderBottomWidth: 3 },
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
