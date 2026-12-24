import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  View,
  useWindowDimensions,
  type ImageSourcePropType,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { tokens as t } from './tokens';
import { AppText } from './primitives';
import {
  canOpenLesson,
  pathRows,
  type PathChapter,
  type PathLesson,
  type PathRow,
} from './path-model';

export type CoursePathProps = {
  chapters: readonly PathChapter[];
  onOpenLesson: (lesson: PathLesson) => void;
  startLabel: string;
  plannedLabel: string;
  completedLabel: string;
  lockedLabel: string;
  mascotSource?: ImageSourcePropType;
  textScale?: number;
};
/** A single expanded route. Availability is supplied by the application, never derived here. */
export function CoursePath({
  chapters,
  onOpenLesson,
  startLabel,
  plannedLabel,
  completedLabel,
  lockedLabel,
  mascotSource,
  textScale = 1,
}: CoursePathProps) {
  const rows = useMemo(() => pathRows(chapters), [chapters]);
  const [width, setWidth] = useState(358);
  const { fontScale } = useWindowDimensions();
  const largeText = textScale * fontScale > 1.35;
  return (
    <FlatList<PathRow>
      accessibilityLabel="Course path"
      data={rows}
      keyExtractor={(row) => row.id}
      initialNumToRender={14}
      windowSize={7}
      contentContainerStyle={s.content}
      style={s.list}
      onLayout={(event) => setWidth(event.nativeEvent.layout.width - 32)}
      renderItem={({ item }) =>
        item.type === 'chapter' ? (
          <View style={[s.chapter, item.chapter.planned && s.chapterPlanned]}>
            <AppText
              variant="caption"
              style={{ color: item.chapter.planned ? t.color.muted : t.color.onPrimary }}
            >
              {item.chapter.eyebrow}
            </AppText>
            <AppText
              variant={largeText ? "label" : "heading"}
              style={{
                color: item.chapter.planned ? t.color.ink : t.color.onPrimary,
                fontWeight: '800',
              }}
            >
              {item.chapter.title}
            </AppText>
            {item.chapter.planned && <AppText variant="caption">{plannedLabel}</AppText>}
          </View>
        ) : (
          <LessonNode
            row={item}
            width={width}
            largeText={largeText}
            onOpen={onOpenLesson}
            startLabel={startLabel}
            plannedLabel={plannedLabel}
            completedLabel={completedLabel}
            lockedLabel={lockedLabel}
            mascotSource={
              item.index === 1 && !item.chapterPlanned && !largeText ? mascotSource : undefined
            }
          />
        )
      }
      ListFooterComponent={<View style={{ height: 40 }} />}
    />
  );
}
function LessonNode({
  row,
  width,
  largeText,
  onOpen,
  startLabel,
  plannedLabel,
  completedLabel,
  lockedLabel,
  mascotSource,
}: {
  row: Extract<PathRow, { type: 'lesson' }>;
  width: number;
  largeText: boolean;
  onOpen: (lesson: PathLesson) => void;
  startLabel: string;
  plannedLabel: string;
  completedLabel: string;
  lockedLabel: string;
  mascotSource?: ImageSourcePropType;
}) {
  const [focused, setFocused] = useState(false);
  const { lesson, index, chapterPlanned, last } = row;
  const available = canOpenLesson(lesson, chapterPlanned),
    current = lesson.status === 'current' && !chapterPlanned;
  const completed = lesson.status === 'completed' && !chapterPlanned;
  const offset = largeText ? 0 : [0, -44, 0, 44, 0, -44][index % 6];
  const itemWidth = largeText ? width : Math.min(196, width - 40);
  const statusText =
    chapterPlanned || lesson.status === 'planned'
      ? plannedLabel
      : completed
        ? completedLabel
        : current
          ? startLabel
          : lockedLabel;
  const icon = completed
    ? 'checkmark'
    : current
      ? 'star'
      : lesson.kind === 'listening'
        ? 'headset-outline'
        : lesson.kind === 'story'
          ? 'book-outline'
          : lesson.kind === 'words'
            ? 'layers-outline'
            : lesson.kind === 'conversation'
              ? 'chatbubbles-outline'
              : 'lock-closed-outline';
  return (
    <View style={s.row}>
      <View
        style={{
          width: itemWidth,
          marginLeft: (width - itemWidth) / 2 + offset,
          alignItems: 'center',
          gap: 2,
        }}
      >
        <Pressable
          testID={`lesson-${lesson.id}`}
          accessibilityRole="button"
          accessibilityLabel={`${lesson.title}. ${statusText}`}
          accessibilityState={{ disabled: !available }}
          aria-disabled={!available}
          disabled={!available}
          onPress={() => onOpen(lesson)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={({ pressed }) => [
            s.lessonButton,
            pressed && { transform: [{ translateY: 2 }] },
          ]}
        >
          {current && (
            <View style={s.callout}>
              <AppText variant="caption" style={{ fontWeight: '800', color: t.color.onAccent }}>
                {startLabel}
              </AppText>
            </View>
          )}
          <View style={[s.ring, current && s.currentRing, focused && s.focusRing]}>
            <View
              style={[
                s.node,
                (current || completed) && s.nodeAvailable,
                completed && s.nodeCompleted,
              ]}
            >
              <Ionicons
                name={icon}
                size={28}
                color={available ? t.color.onPrimary : t.color.disabledInk}
              />
            </View>
          </View>
        </Pressable>
        <AppText variant="label" style={{ fontWeight: '700', textAlign: 'center' }}>
          {lesson.title}
        </AppText>
        {current && lesson.subtitle && (
          <AppText variant="caption" tone="muted" style={{ textAlign: 'center' }}>
            {lesson.subtitle}
          </AppText>
        )}
        {chapterPlanned && (
          <AppText variant="caption" tone="muted">
            {plannedLabel}
          </AppText>
        )}
        {!last && (
          <View
            accessible={false}
            importantForAccessibility="no-hide-descendants"
            style={[
              s.connector,
              { transform: [{ rotate: offset < 0 ? '-28deg' : offset > 0 ? '28deg' : '-20deg' }] },
            ]}
          />
        )}
      </View>
      {mascotSource && (
        <View
          pointerEvents="none"
          accessible={false}
          importantForAccessibility="no-hide-descendants"
          style={s.mascot}
        >
          <AppText variant="label" style={{ fontWeight: '700', textAlign: 'center' }}>
            Cześć!
          </AppText>
          <Image
            source={mascotSource}
            style={{ width: 72, height: 72, borderRadius: 36 }}
            resizeMode="contain"
            accessible={false}
          />
        </View>
      )}
    </View>
  );
}
const s = StyleSheet.create({
  list: { flex: 1, width: '100%', maxWidth: t.size.content, alignSelf: 'center' },
  content: { paddingHorizontal: 16, paddingTop: 4, paddingBottom: 24 },
  chapter: {
    backgroundColor: t.color.primary,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 1,
    marginBottom: 8,
    marginTop: 4,
  },
  chapterPlanned: { backgroundColor: t.color.selected, marginTop: 30 },
  row: { paddingBottom: 3, minHeight: 102 },
  lessonButton: { alignItems: 'center', gap: 3 },
  ring: { padding: 2, borderWidth: 3, borderColor: 'transparent', borderRadius: 999 },
  currentRing: { borderColor: t.color.accent },
  focusRing: { borderColor: t.color.focus },
  node: {
    width: 54,
    height: 54,
    borderRadius: 999,
    backgroundColor: t.color.disabled,
    borderBottomWidth: 4,
    borderBottomColor: '#C3C9BF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  nodeAvailable: { backgroundColor: t.color.primary, borderBottomColor: t.color.primaryPressed },
  nodeCompleted: {
    borderWidth: 3,
    borderColor: '#90B493',
    borderBottomWidth: 4,
    borderBottomColor: t.color.primaryPressed,
  },
  connector: {
    width: 4,
    height: 10,
    backgroundColor: t.color.divider,
    borderRadius: 4,
    marginVertical: 0,
  },
  callout: {
    backgroundColor: t.color.accent,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 4,
    marginBottom: 0,
  },
  mascot: { position: 'absolute', right: 0, top: 0, width: 88, alignItems: 'center', gap: 4 },
});
