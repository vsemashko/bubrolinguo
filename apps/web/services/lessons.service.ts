// Lessons Service - Lesson data and progress management

import { get, post } from '@/lib/api';
import { Lesson, LessonResult, CEFRLevel } from '@/types/lesson';
import {
  mockLessons,
  useMockData,
  mockDelay,
  mockApiResponse,
  type Lesson as MockLesson
} from '@/lib/mockData';

/**
 * Convert mock lesson to frontend lesson type
 */
function convertMockLesson(mockLesson: MockLesson): Lesson {
  return {
    id: mockLesson.id,
    lesson_number: mockLesson.lessonNumber,
    level: mockLesson.level as CEFRLevel,
    unit_number: Math.ceil(mockLesson.lessonNumber / 5),
    order_in_unit: ((mockLesson.lessonNumber - 1) % 5) + 1,
    title_en: mockLesson.titleEn,
    title_ru: mockLesson.titleRu,
    description_en: mockLesson.descriptionEn,
    description_ru: mockLesson.descriptionRu,
    exercises: (mockLesson.exercises || []) as unknown as Lesson['exercises'],
    xp_reward: mockLesson.xpReward,
    estimated_duration: mockLesson.estimatedMinutes,
  };
}

/**
 * Get all lessons
 */
export async function getLessons(filters?: {
  level?: CEFRLevel | 'all';
  status?: 'all' | 'not_started' | 'in_progress' | 'completed';
}) {
  if (useMockData()) {
    await mockDelay(300);
    let filteredLessons = mockLessons;

    // Apply level filter
    if (filters?.level && filters.level !== 'all') {
      filteredLessons = filteredLessons.filter(l => l.level === filters.level);
    }

    const lessons = filteredLessons.map(convertMockLesson);
    return mockApiResponse({ lessons });
  }

  const response = await get<{ lessons: any[]; total?: number }>('/lessons', filters);
  if (response.success && response.data) {
    return {
      ...response,
      data: {
        lessons: response.data.lessons.map(normalizeLessonSummary),
        total: response.data.total,
      },
    };
  }
  return response as any;
}

/**
 * Get lesson by ID
 */
export async function getLessonById(lessonId: string) {
  if (useMockData()) {
    await mockDelay(200);
    const mockLesson = mockLessons.find(l => l.id === lessonId);

    if (!mockLesson) {
      return mockApiResponse(
        { message: 'Lesson not found' } as any,
        false
      );
    }

    const lesson = convertMockLesson(mockLesson);
    return mockApiResponse({ lesson });
  }

  return get<{ lesson: Lesson }>(`/lessons/${lessonId}`);
}

/**
 * Submit lesson completion
 */
export async function submitLessonResult(
  lessonId: string,
  result: LessonResult | { score: number; timeSpent: number }
) {
  if (useMockData()) {
    await mockDelay(500);
    const mockLesson = mockLessons.find(l => l.id === lessonId);
    const timeSpent = 'time_spent' in result ? result.time_spent : result.timeSpent;

    const xpEarned = mockLesson ? Math.floor(mockLesson.xpReward * (result.score / 100)) : 0;

    return mockApiResponse({
      progress: {
        lessonId,
        completed: result.score >= 70,
        score: result.score,
        timeSpent,
        xpEarned,
        completedAt: new Date().toISOString(),
      },
      achievements: result.score >= 90 ? [{
        id: 'achievement-perfectionist',
        name: 'Perfectionist',
        description: 'Score 90% or higher on a lesson',
      }] : [],
    });
  }

  const body = 'xp_earned' in result
    ? result
    : {
        score: result.score,
        xp_earned: Math.max(0, Math.round(result.score)),
        mistakes_count: result.score >= 70 ? 0 : 1,
        time_spent: result.timeSpent,
        exercise_results: [],
      };

  return post<{
    xp_earned: number;
    achievements_unlocked: string[];
    level_up: boolean;
  }>(`/lessons/${lessonId}/complete`, body);
}

function normalizeLessonSummary(lesson: any): Lesson {
  return {
    id: lesson.id,
    lesson_number: lesson.lesson_number ?? lesson.lessonNumber,
    level: lesson.level,
    unit_number: lesson.unit_number ?? lesson.unitNumber,
    order_in_unit: lesson.order_in_unit ?? lesson.orderInUnit,
    title_en: lesson.title_en ?? lesson.titleEn,
    title_ru: lesson.title_ru ?? lesson.titleRu,
    description_en: lesson.description_en ?? lesson.descriptionEn,
    description_ru: lesson.description_ru ?? lesson.descriptionRu,
    exercises: lesson.exercises ?? [],
    xp_reward: lesson.xp_reward ?? lesson.xpReward,
    estimated_duration: lesson.estimated_duration ?? lesson.estimatedDuration,
    target_words: lesson.target_words,
    grammar_topics: lesson.grammar_topics,
  };
}
