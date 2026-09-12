import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import type { ActiveSession, Exercise, SourceLanguage } from '@bubrolinguo/content-contracts';
import { Button } from './Button';
import { copy } from './copy';
export interface PracticeMistake {
  mistakeId: string;
  exerciseId: string;
  contentVersion: string;
  sourceSessionId: string;
  lastWrongAt: string;
  exercise: Exercise;
}
export function PracticeOverview({
  language,
  mistakes,
  loading,
  error,
  busy,
  session,
  onStart,
  onRefresh,
  onResume,
}: {
  language: SourceLanguage;
  mistakes: PracticeMistake[] | null;
  loading: boolean;
  error: string;
  busy: boolean;
  session?: ActiveSession;
  onStart: () => void;
  onRefresh: () => void;
  onResume: () => void;
}) {
  const t = copy[language];
  const pending = session && !session.acknowledgement;
  return (
    <>
      <Text style={s.heading}>{t.practice}</Text>
      {pending ? (
        <View style={s.resume}>
          <Text style={s.title}>{t.savedPractice}</Text>
          <Text style={s.body}>{session.completion ? t.waiting : t.saved}</Text>
          <Button disabled={busy} onPress={onResume}>
            {t.continue}
          </Button>
        </View>
      ) : null}
      <View style={s.card}>
        <View style={s.cardHeader}>
          <View style={s.icon}>
            <Ionicons accessible={false} aria-hidden name="barbell" size={30} color="#657ca3" />
          </View>
          <View style={s.grow}>
            <Text style={s.title}>{t.mistakesTitle}</Text>
            <Text style={s.body}>{t.practiceDescription}</Text>
          </View>
        </View>
        {loading && mistakes === null ? (
          <Text accessibilityLiveRegion="polite" style={s.body}>
            {t.loading}
          </Text>
        ) : error ? (
          <>
            <Text accessibilityRole="alert" style={s.body}>
              {t.practiceLoadFailed}
            </Text>
            <Button secondary disabled={busy || loading} onPress={onRefresh}>
              {t.tryAgain}
            </Button>
          </>
        ) : mistakes !== null ? (
          <>
            {mistakes.length === 0 ? (
              <View style={s.empty}>
                <Ionicons
                  accessible={false}
                  aria-hidden
                  name="checkmark-circle-outline"
                  size={38}
                  color="#579364"
                />
                <Text style={s.title}>{t.noMistakes}</Text>
                <Text style={s.body}>{t.practiceScope}</Text>
              </View>
            ) : (
              <>
                <View style={s.countRow}>
                  <Text style={s.count}>{mistakes.length}</Text>
                  <Text style={s.body}>{t.readyToReview}</Text>
                </View>
                {!pending ? (
                  <Button disabled={busy || loading} onPress={onStart}>
                    {t.reviewMistakes}
                  </Button>
                ) : null}
                <Text style={s.caption}>{t.practiceBatch}</Text>
                {mistakes.slice(0, 3).map((m) => (
                  <View key={m.mistakeId} style={s.item}>
                    <Ionicons
                      accessible={false}
                      aria-hidden
                      name="return-down-back"
                      size={18}
                      color="#7a8a77"
                    />
                    <Text style={s.itemText}>{m.exercise.prompt[language]}</Text>
                  </View>
                ))}
                <Text style={s.caption}>{t.practiceScope}</Text>
              </>
            )}
            <Button secondary disabled={busy || loading} onPress={onRefresh}>
              {t.refreshMistakes}
            </Button>
          </>
        ) : null}
      </View>
    </>
  );
}
const s = StyleSheet.create({
  heading: { fontSize: 26, lineHeight: 33, fontWeight: '700', color: '#203f32' },
  card: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#dce4d7',
    borderRadius: 18,
    padding: 18,
    gap: 17,
  },
  cardHeader: { flexDirection: 'row', gap: 14, alignItems: 'center' },
  icon: { backgroundColor: '#edf1f8', borderRadius: 14, padding: 12 },
  grow: { flex: 1, minWidth: 0, gap: 5 },
  title: { fontSize: 19, lineHeight: 25, fontWeight: '700', color: '#35543e' },
  body: { fontSize: 15, lineHeight: 23, color: '#526357', flexShrink: 1 },
  caption: { fontSize: 12, lineHeight: 18, color: '#65735f' },
  countRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  count: { fontSize: 34, fontWeight: '800', color: '#4c6e98' },
  empty: { gap: 12, paddingVertical: 8 },
  item: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start',
    borderTopWidth: 1,
    borderColor: '#edf0e9',
    paddingTop: 13,
  },
  itemText: { flex: 1, minWidth: 0, color: '#526357', fontSize: 14, lineHeight: 21 },
  resume: { backgroundColor: '#ecf1f8', borderRadius: 16, padding: 17, gap: 10 },
});
