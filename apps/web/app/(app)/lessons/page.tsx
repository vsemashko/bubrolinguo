'use client';

import { useEffect, useState } from 'react';
import { getLessons } from '@/services/lessons.service';
import { CEFRLevel } from '@/types/lesson';
import { LessonCard, LessonCardData } from '@/components/lessons/LessonCard';
import { Card } from '@/components/ui';

export default function LessonsPage() {
  const [lessons, setLessons] = useState<LessonCardData[]>([]);
  const [selectedLevel, setSelectedLevel] = useState<CEFRLevel | 'all'>('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadLessons() {
      setLoading(true);
      setError(null);
      const response = await getLessons({ level: selectedLevel, status: 'all' });

      if (response.success && response.data) {
        setLessons(response.data.lessons.map((lesson: any) => ({
          id: lesson.id,
          lessonNumber: lesson.lesson_number,
          level: lesson.level,
          titleEn: lesson.title_en,
          titleRu: lesson.title_ru,
          descriptionEn: lesson.description_en,
          descriptionRu: lesson.description_ru,
          xpReward: lesson.xp_reward,
          estimatedDuration: lesson.estimated_duration,
          exerciseCount: lesson.exercises?.length ?? lesson.exerciseCount ?? 0,
          userProgress: lesson.userProgress,
          isLocked: Boolean(lesson.isLocked),
        })));
      } else {
        setError(response.error?.message || 'Failed to load lessons');
      }
      setLoading(false);
    }

    loadLessons().catch((loadError) => {
      setError(loadError instanceof Error ? loadError.message : 'Failed to load lessons');
      setLoading(false);
    });
  }, [selectedLevel]);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Polish Lessons</h1>
        <p className="text-gray-600">Lessons are loaded from the local API.</p>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {(['all', 'A1', 'A2', 'B1', 'B2', 'C1'] as const).map((level) => (
          <button
            key={level}
            onClick={() => setSelectedLevel(level)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedLevel === level
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            {level === 'all' ? 'All Levels' : level}
          </button>
        ))}
      </div>

      {loading && <p className="text-gray-600">Loading lessons...</p>}
      {error && <Card className="border-red-200 bg-red-50 text-red-700">{error}</Card>}
      {!loading && !error && lessons.length === 0 && (
        <Card className="text-center text-gray-600">No lessons found for this filter.</Card>
      )}
      {!loading && !error && lessons.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {lessons.map((lesson) => (
            <LessonCard key={lesson.id} lesson={lesson} language="en" />
          ))}
        </div>
      )}
    </div>
  );
}
